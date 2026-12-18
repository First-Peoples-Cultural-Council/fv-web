import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router'

// FPCC
import DashboardLanding from 'components/DashboardLanding'
import DashboardTablePaginated from 'components/DashboardTablePaginated'
import getIcon from 'common/utils/getIcon'

function DashboardPagesPresentation({
  queryResponse,
  headerContent,
  tileContent,
  site,
  page,
  setPage,
}) {
  return (
    <div data-testid="DashboardPagesPresentation" className="space-y-5">
      <DashboardLanding.Presentation
        tileContent={tileContent}
        headerContent={headerContent}
        site={site}
      >
        <DashboardTablePaginated
          queryResponse={queryResponse}
          page={page}
          setPage={setPage}
          tableHead={
            <thead className="text-charcoal-500 bg-charcoal-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left">
                  Title
                </th>
                <th scope="col" className="px-6 py-3 text-left">
                  Subtitle
                </th>
                <th scope="col" className="px-6 py-3 text-left">
                  URL
                </th>
                <th scope="col" className="px-6 py-3 text-center">
                  Edit
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 whitespace-nowrap text-center"
                >
                  Go to
                </th>
              </tr>
            </thead>
          }
          tableBody={
            <tbody className="bg-white divide-y divide-charcoal-100 text-sm text-charcoal-900">
              {queryResponse?.data?.results?.map((customPage) => (
                <tr key={customPage.id}>
                  <td className="px-6 py-3 whitespace-normal">
                    {customPage.title}
                  </td>
                  <td className="px-6 py-3 whitespace-normal">
                    {customPage.subtitle}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap">
                    {customPage.url}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-center">
                    <Link
                      data-testid={`${customPage.title}-edit-btn`}
                      to={`/${site?.sitename}/dashboard/edit/page?slug=${customPage?.url}`}
                      className="btn-tertiary btn-md-icon"
                    >
                      {getIcon('Pencil')}
                    </Link>
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-center">
                    <Link
                      to={customPage.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-tertiary btn-md-icon"
                    >
                      {getIcon('Link')}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          }
        />
      </DashboardLanding.Presentation>
    </div>
  )
}
// PROPTYPES
const { array, func, number, object, string } = PropTypes
DashboardPagesPresentation.propTypes = {
  queryResponse: object,
  headerContent: object,
  site: object,
  sitename: string,
  tileContent: array,
  page: number,
  setPage: func,
}

export default DashboardPagesPresentation
