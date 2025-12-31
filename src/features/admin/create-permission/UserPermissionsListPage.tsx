import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import {
  DataGrid,
  type DataGridColumn,
  type DataGridPagination,
} from '@tebo-frontend/tebo-ui-components';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TableHeaderWithFilters from 'src/@core/components/common/TableHeaderWithFilters';
import PageHeaderTitle from 'src/@core/components/common/PageHeaderTitle';
import { usePermissions } from './usePermissions';
import { UserStatusType } from 'src/types/types';
import CustomChip from 'src/@core/components/mui/chip';
import { alpha } from '@mui/system';
import { useHeaderStore } from 'src/stores';
import { useRouteTitle } from 'src/@core/hooks/useRouteTitle';

const userStatusObj: UserStatusType = {
  Active: 'success',
  pending: 'warning',
  Inactive: 'secondary',
};

function UserPermissionsListPage() {
  const navigate = useNavigate();
  const { setTitle } = useHeaderStore();
  const [searchValue, setSearchValue] = useState('');
  const [debouncedSearchValue, setDebouncedSearchValue] = useState('');
  const [statusFilter, setStatusFilter] = useState<(string | number)[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // ** Auto-set title from route staticData or navigation menu
  useRouteTitle();

  // Debounce search to reduce API calls while typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchValue(searchValue);
      setPage(1); // reset to first page when search changes
    }, 500);

    return () => clearTimeout(timer);
  }, [searchValue]);

  // Use custom hook for permissions data
  const { permissions, totalCount, statuses, isFetching } = usePermissions(
    debouncedSearchValue,
    {
      status: statusFilter,
    },
    { page, pageSize }
  );

  // Calculate active filters count
  const activeFiltersCount = statusFilter.length;

  const handleClearFilters = () => {
    setStatusFilter([]);
  };

  const handleCreateClick = () => {
    setTitle('Create User Permission');
    navigate({ to: '/admin/user-permissions/create' });
  };

  const handleRowClick = (row: any) => {
    navigate({
      to: '/admin/user-permissions/$id',
      params: { id: row.id.toString() },
    });
  };

  const columns: DataGridColumn[] = [
    {
      field: 'name',
      headerName: 'PERMISSION NAME',
      minWidth: 240,
      maxWidth: 240,
      filter: { type: 'none' },
      renderCell: (value: any) => (
        <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 400 }}>
          {value}
        </Typography>
      ),
    },
    {
      field: 'module',
      headerName: 'MODULE',
      minWidth: 236,
      maxWidth: 236,
      renderCell: (value: any) => (
        <CustomChip
          rounded
          skin="light"
          size="small"
          label={value}
          sx={{
            backgroundColor: (theme) => alpha(theme.palette.customColors.greyDark, 0.16),
            color: (theme) => theme.palette.customColors.greyDark,
          }}
        />
      ),
    },
    {
      field: 'status',
      headerName: 'STATUS',
      minWidth: 117,
      // maxWidth: 117,
      filter: {
        type: 'dropdown',
        options: statuses,
        selectedValues: statusFilter,
        onChange: setStatusFilter,
        enableSearch: false,
      },
      renderCell: (value: any) => {
        return (
          <CustomChip
            rounded
            skin="light"
            size="small"
            label={value}
            color={userStatusObj[value]}
            sx={{ textTransform: 'capitalize' }}
          />
        );
      },
    },
  ];

  const pagination: DataGridPagination = {
    // NOTE: ui-component DataGrid expects 1-based page here
    page: page,
    count: Math.ceil(totalCount / pageSize),
    pageSize: pageSize,
    total: totalCount,
    // ui-component passes 1-based page to this callback
    onPageChange: (newPage) => setPage(newPage),
    onPageSizeChange: (newPageSize) => {
      // ui-component currently calls onPageSizeChange even when only page changes
      // so guard to avoid resetting page back to 1 on every click.
      if (newPageSize !== pageSize) {
        setPageSize(newPageSize);
        setPage(1);
      }
    },
    pageSizeOptions: [10, 25, 50],
  };

  return (
    <Box>
      <PageHeaderTitle />
      <Card>
        <TableHeaderWithFilters
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          searchPlaceholder="Search by permission name"
          createButtonText="Create User Permissions"
          onCreateClick={handleCreateClick}
          activeFiltersCount={activeFiltersCount}
          onClearFilters={handleClearFilters}
        />
        <DataGrid
          columns={columns}
          rows={permissions}
          loading={isFetching}
          enablePagination={true}
          pagination={pagination}
          rowColorMode="striped"
          autoHeight={false}
          onRowClick={handleRowClick}
          // sx={{ flex: 1, minHeight: 0 }}
        />
      </Card>
    </Box>
  );
}

export default UserPermissionsListPage;
