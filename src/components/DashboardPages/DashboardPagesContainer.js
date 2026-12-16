import React from 'react'

// FPCC
import DashboardPagesData from 'components/DashboardPages/DashboardPagesData'
import DashboardPagesPresentation from 'components/DashboardPages/DashboardPagesPresentation'

function DashboardPagesContainer() {
  const { queryResponse, headerContent, site, tileContent, page, setPage } =
    DashboardPagesData()
  return (
    <DashboardPagesPresentation
      queryResponse={queryResponse}
      headerContent={headerContent}
      tileContent={tileContent}
      site={site}
      page={page}
      setPage={setPage}
    />
  )
}

export default DashboardPagesContainer
