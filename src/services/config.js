import ky from 'ky'

// FPCC
import GlobalConfiguration from 'src/GlobalConfiguration'
import { getAuthHeaderIfTokenExists } from 'common/utils/authHelpers'

const parseJson = (text) => (text === '' ? undefined : JSON.parse(text))

export function apiBase() {
  return ky.create({
    baseUrl: GlobalConfiguration.API_URL,
    timeout: 60000,
    headers: getAuthHeaderIfTokenExists(),
    parseJson,
  })
}

export function audioUploadApi() {
  return ky.create({
    baseUrl: GlobalConfiguration.API_URL,
    timeout: 300000,
    headers: getAuthHeaderIfTokenExists(),
    parseJson,
  })
}

export const externalApi = ky.create({
  timeout: 60000,
  parseJson,
})
