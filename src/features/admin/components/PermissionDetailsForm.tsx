import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import MenuItem from '@mui/material/MenuItem';
import { TextField, Select } from '@tebo-frontend/tebo-ui-components';
import { Grid } from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';
import { PermissionDetailsFormProps } from 'src/types/admin/permission.types';

function PermissionDetailsForm({
  modules,
  statuses,
  modulesLoading,
  isViewMode = false,
}: PermissionDetailsFormProps) {
  const {
    control,
    formState: { errors },
    watch,
  } = useFormContext();
  const description = watch('description') || '';

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        gap: 4,
        position: 'relative',
        zIndex: 1,
        '& .MuiPopover-root': {
          zIndex: 1300, // Ensure dropdowns appear above other content
        },
      }}
    >
      {/* Details Card */}
      <Card
        sx={{
          p: 6,
          flex: { xs: '1 1 auto', md: '2 1 0%' },
          position: 'relative',
          overflow: 'visible', // Allow dropdown to overflow card boundaries
        }}
      >
        <Typography variant="h5" sx={{ mb: 4, color: 'text.disabled' }}>
          Details
        </Typography>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 8, md: 6 }}>
            <Controller
              name="permissionName"
              control={control}
              render={({ field }) => (
                <TextField
                  label="Permission Name"
                  required
                  value={field.value}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= 300) {
                      field.onChange(value);
                    }
                  }}
                  placeholder="e.g Customer-Viewer"
                  size="small"
                  disabled={isViewMode}
                  error={Boolean(errors.permissionName)}
                  helperText={errors.permissionName?.message as string}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 8, md: 6 }}>
            <Controller
              name="module"
              control={control}
              render={({ field }) => (
                <Select
                  label="Module Group"
                  required
                  value={field.value}
                  onChange={(e) => {
                    const value = e.target.value as string;
                    field.onChange(value);
                  }}
                  placeholder="Select"
                  size="small"
                  disabled={modulesLoading || isViewMode}
                  error={Boolean(errors.module)}
                  helperText={errors.module?.message as string}
                >
                  {modules.map((mod) => (
                    <MenuItem key={mod.moduleId} value={mod.module}>
                      {mod.module}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 8, md: 6 }}>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <TextField
                  label="Description"
                  value={field.value}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= 1000) {
                      field.onChange(value);
                    }
                  }}
                  placeholder="Write description here..."
                  helperText={isViewMode ? undefined : `${description.length}/1000`}
                  multiline
                  rows={2}
                  size="small"
                  disabled={isViewMode}
                />
              )}
            />
          </Grid>
        </Grid>
      </Card>

      {/* Status Card */}
      <Card
        sx={{
          p: 6,
          flex: { xs: '1 1 auto', md: '1 1 0%' },
          alignSelf: { xs: 'stretch', md: 'flex-start' },
          position: 'relative',
          zIndex: 0, // Lower z-index so dropdowns can appear above
        }}
      >
        <Typography variant="h5" sx={{ mb: 4, color: 'text.disabled' }}>
          Status
        </Typography>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 8, md: 12 }}>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select
                  label="Select"
                  required
                  value={field.value}
                  onChange={(e) => {
                    const value = e.target.value as string;
                    field.onChange(value);
                  }}
                  placeholder="Select"
                  size="small"
                  disabled={isViewMode}
                  error={Boolean(errors.status)}
                  helperText={errors.status?.message as string}
                >
                  {statuses.map((stat) => (
                    <MenuItem key={stat.id} value={stat.label}>
                      {stat.label}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
          </Grid>
        </Grid>
      </Card>
    </Box>
  );
}

export default PermissionDetailsForm;
