import { useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

// FPCC
import { ERROR, SUCCESS } from 'common/constants'
import { useNotification } from 'context/NotificationContext'
import { convertJsonToReadableString } from 'common/utils/stringHelpers'

export default function useMutationWithNotification({
  mutationFn,
  onSuccessCallback,
  queryKeyToInvalidate,
  redirectTo,
  type,
  actionWord = 'saved',
}) {
  const queryClient = useQueryClient()
  const { setNotification } = useNotification()
  const navigate = useNavigate()
  const isSubmittingRef = useRef(false)

  const mutation = useMutation({
    mutationFn,
    onSuccess: (response) => {
      setNotification({
        type: SUCCESS,
        message: `Success! The ${type} has been ${actionWord}.`,
      })
      if (onSuccessCallback) {
        onSuccessCallback(response)
      }
      if (redirectTo) {
        navigate(redirectTo)
      }
    },
    onError: async (error) => {
      const response = await error?.data
      const readableMessage = convertJsonToReadableString(response)

      setNotification({
        type: ERROR,
        message: `ERROR: Your ${type} was NOT ${actionWord}. ${
          readableMessage || ''
        }Please try again. If the error persists please contact FirstVoices Support.`,
      })
    },
    onSettled: (data, error) => {
      const willRedirect = !!(onSuccessCallback || redirectTo)
      if (error || !willRedirect) {
        isSubmittingRef.current = false
      }
      if (queryKeyToInvalidate) {
        queryClient.invalidateQueries({ queryKey: queryKeyToInvalidate })
      }
    },
  })

  const mutate = (variables, options) => {
    if (isSubmittingRef.current) return
    isSubmittingRef.current = true
    mutation.mutate(variables, options)
  }

  return { ...mutation, mutate }
}
