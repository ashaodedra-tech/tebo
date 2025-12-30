import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  TextField,
  Select,
  Autocomplete,
  // Radio,
  // RadioGroup,
  Checkbox,
  Accordion,
  Button,
  Avatar,
  AvatarGroup,
  Badge,
  Form,
  RadioGroup,
  Radio,
  Toast,
  ConfirmationModal,
  FilterDropdown,
  DataGrid,
  Stepper,
  type DataGridColumn,
  type DataGridPagination,
  type ColumnFilter,
  DateRangeFilterFlatpickr,
} from "@tebo-frontend/tebo-ui-components";
// import TextField from "src/@core/components/mui/text-field";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import MenuItem from "@mui/material/MenuItem";
import Popover from "@mui/material/Popover";
import { useTheme } from "@mui/material/styles";
import {
  EmailOutlined,
  VisibilityOutlined,
  VisibilityOffOutlined,
  Send,
  Notifications,
  Mail,
  ShoppingCart,
  Person,
  Favorite,
  FavoriteBorder,
  Star,
  StarBorder,
  FilterList,
  Delete,
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import Chip from "@mui/material/Chip";
// import { Radio, RadioGroup } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear"; // Or any other icon
import DatePickerWrapper from "src/@core/styles/libs/react-datepicker";
import PickersRange from "src/@core/components/picker-range/PickerRange";

// Mock data for autocomplete examples
const top100Films = [
  { title: "The Shawshank Redemption", year: 1994 },
  { title: "The Godfather", year: 1972 },
  { title: "The Godfather: Part II", year: 1974 },
  { title: "The Dark Knight", year: 2008 },
  { title: "12 Angry Men", year: 1957 },
  { title: "Schindler's List", year: 1993 },
  { title: "Pulp Fiction", year: 1994 },
  { title: "The Lord of the Rings: The Return of the King", year: 2003 },
  { title: "The Good, the Bad and the Ugly", year: 1966 },
  { title: "Fight Club", year: 1999 },
  { title: "Inception", year: 2010 },
  { title: "Casablanca", year: 1942 },
];

// Fixed Options Autocomplete Component
const FixedOptionsAutocomplete = ({
  value,
  onChange,
}: {
  value: any[];
  onChange: (value: any[]) => void;
}) => {
  const fixedOptions = [top100Films[6]]; // Pulp Fiction
  const currentValue =
    value.length > 0 ? value : [...fixedOptions, top100Films[10]];

  return (
    <Autocomplete
      multiple
      value={currentValue}
      options={top100Films}
      getOptionLabel={(option) => option.title || ""}
      onChange={(_, newValue) => {
        onChange([
          ...fixedOptions,
          ...newValue.filter((option) => fixedOptions.indexOf(option) === -1),
        ]);
      }}
      renderValue={(tagValue, getTagProps) =>
        tagValue.map((option, index) => (
          <Chip
            label={option.title}
            {...getTagProps({ index })}
            disabled={fixedOptions.indexOf(option) !== -1}
            key={index}
            deleteIcon={<ClearIcon />}
          />
        ))
      }
      fullWidth
      renderInput={(params) => (
        <TextField {...params} label="Fixed tag" placeholder="Favorites" />
      )}
    />
  );
};

// Limit Tags Autocomplete Component
const LimitTagsAutocomplete = () => {
  return (
    <Autocomplete
      multiple
      limitTags={2}
      options={top100Films}
      getOptionLabel={(option) => option.title || ""}
      defaultValue={[
        top100Films[5],
        top100Films[4],
        top100Films[3],
        top100Films[2],
        top100Films[1],
        top100Films[0],
      ]}
      fullWidth
      renderInput={(params) => (
        <TextField {...params} label="limitTags" placeholder="Favorites" />
      )}
    />
  );
};

// const SendIcon = () => <span aria-hidden="true">📤</span>;
export const Route = createFileRoute("/")({
  component: HomeRoute,
});

function HomeRoute() {
  const theme = useTheme();
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [country, setCountry] = useState("");
  const [language, setLanguage] = useState("");
  const [status, setStatus] = useState("");
  const [userRole, setUserRole] = useState("");
  const [multiSelectItems, setMultiSelectItems] = useState<string[]>([]);
  const [configSelect, setConfigSelect] = useState("");
  const [autocompleteValue, setAutocompleteValue] = useState<string | null>(
    null
  );
  const [autocompleteMultiValue, setAutocompleteMultiValue] = useState<
    string[]
  >([]);
  const [fixedOptionsValue, setFixedOptionsValue] = useState<any[]>([]);
  const [radioValue, setRadioValue] = useState("");
  const [radioValue2, setRadioValue2] = useState("");
  const [checkbox1, setCheckbox1] = useState(false);
  const [checkbox3, setCheckbox3] = useState(false);

  // Checkbox states for comprehensive examples
  const [checked, setChecked] = useState(true);
  const [controlledChecked, setControlledChecked] = useState(true);
  const [customChecked1, setCustomChecked1] = useState(false);
  const [customChecked2, setCustomChecked2] = useState(false);
  const [customChecked3, setCustomChecked3] = useState(false);
  const [labelTop, setLabelTop] = useState(false);
  const [labelBottom, setLabelBottom] = useState(false);
  const [labelStart, setLabelStart] = useState(false);
  const [labelEnd, setLabelEnd] = useState(false);
  const [primaryColor, setPrimaryColor] = useState(true);
  const [secondaryColor, setSecondaryColor] = useState(true);
  const [successColor, setSuccessColor] = useState(true);
  const [errorColor, setErrorColor] = useState(true);
  const [warningColor, setWarningColor] = useState(true);
  const [infoColor, setInfoColor] = useState(true);
  const [heartChecked, setHeartChecked] = useState(false);
  const [starChecked, setStarChecked] = useState(false);

  // Stepper states
  const [stepperActiveStep, setStepperActiveStep] = useState(0);
  const [permissionName, setPermissionName] = useState("");
  const [module, setModule] = useState("");
  const [description, setDescription] = useState("");
  const [permissionStatus, setPermissionStatus] = useState("Active");
  const [gilad1, setGilad1] = useState(true);
  const [jason1, setJason1] = useState(false);
  const [antoine1, setAntoine1] = useState(false);
  const [gilad2, setGilad2] = useState(true);
  const [jason2, setJason2] = useState(false);
  const [antoine2, setAntoine2] = useState(false);

  // Toast states
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [showErrorToast, setShowErrorToast] = useState(false);
  const [showWarningToast, setShowWarningToast] = useState(false);
  const [showInfoToast, setShowInfoToast] = useState(false);

  // Confirmation Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDiscardModal, setShowDiscardModal] = useState(false);

  // FilterDropdown states
  const [rolesSelected, setRolesSelected] = useState<(string | number)[]>([
    "admin",
  ]);
  const [statusSelected, setStatusSelected] = useState<(string | number)[]>([
    "invited",
  ]);

  // Popover states for FilterDropdown
  const [rolesAnchorEl, setRolesAnchorEl] = useState<HTMLButtonElement | null>(
    null
  );
  const [statusAnchorEl, setStatusAnchorEl] =
    useState<HTMLButtonElement | null>(null);

  const rolesOpen = Boolean(rolesAnchorEl);
  const statusOpen = Boolean(statusAnchorEl);

  const handleRolesClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setRolesAnchorEl(event.currentTarget);
  };

  const handleRolesClose = () => {
    setRolesAnchorEl(null);
  };

  const handleStatusClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setStatusAnchorEl(event.currentTarget);
  };

  const handleStatusClose = () => {
    setStatusAnchorEl(null);
  };

  const selectedCount1 = [gilad1, jason1, antoine1].filter(Boolean).length;
  const selectedCount2 = [gilad2, jason2, antoine2].filter(Boolean).length;
  const hasError1 = selectedCount1 !== 2;
  const hasError2 = selectedCount2 !== 2;

  const isEmailInvalid =
    Boolean(email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Custom styled checkbox for customization example
  const CustomCheckbox = styled(Checkbox)(({ theme }) => ({
    "& .MuiSvgIcon-root": {
      borderRadius: theme.shape.borderRadius,
      border: `2px solid ${theme.palette.grey[400]}`,
      width: 20,
      height: 20,
    },
    "&.Mui-checked .MuiSvgIcon-root": {
      backgroundColor: theme.palette.primary.main,
      borderColor: theme.palette.primary.main,
    },
  }));

  return (
    <Box sx={{ padding: "2rem" }}>
      <h1>Welcome to Tebo Design</h1>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 4, mt: 2 }}>
        {/* Button Examples Card */}
        <Card>
          <CardHeader title="Shared Button Examples" />
          <CardContent>
            <Typography variant="body2" sx={{ mb: 2, color: "text.secondary" }}>
              Quick sanity checks for the shared button component.
            </Typography>
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <Button variant="contained" color="primary" size="small">
                Small Button
              </Button>
              <Button variant="contained" color="primary" size="medium">
                Medium Button
              </Button>
              <Button variant="contained" color="secondary">
                Secondary Action
              </Button>
              <Button variant="outlined" color="primary">
                Outlined Button
              </Button>
              <Button variant="contained" color="error" startIcon={<Delete />}>
                Delete
              </Button>
            </Box>

            {/* <DatePickerWrapper>
              <PickersRange popperPlacement={"top"} />
            </DatePickerWrapper> */}
          </CardContent>
        </Card>

        {/* <Card>
          <CardContent sx={{ height: "100%" }}>
            <DateRangeFilterFlatpickr />
          </CardContent>
        </Card> */}

        {/* Select Examples Card */}
        <Card>
          <CardHeader title="Shared Select Examples" />
          <CardContent>
            <Box
              sx={{
                display: "grid",
                gap: 2.5,
                maxWidth: "420px",
              }}
            >
              {/* Image 1 Style: Single Select with Required */}
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 1.5, fontWeight: 600 }}
                >
                  Single Select
                </Typography>
                <Select
                  label="User Role"
                  value={userRole}
                  onChange={(event) =>
                    setUserRole(event.target.value as string)
                  }
                  placeholder="Select"
                  required
                  fullWidth
                >
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="content">Content</MenuItem>
                  <MenuItem value="finance">Finance</MenuItem>
                  <MenuItem value="marketing">Marketing</MenuItem>
                  <MenuItem value="super-admin">Super Admin</MenuItem>
                </Select>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Autocomplete Examples Card */}
        <Card>
          <CardHeader title="Shared Autocomplete Examples" />
          <CardContent>
            <Box
              sx={{
                display: "grid",
                gap: 2.5,
                maxWidth: "420px",
              }}
            >
              {/* Single Autocomplete */}
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 1.5, fontWeight: 600 }}
                >
                  Single Autocomplete
                </Typography>
                <Autocomplete
                  options={[
                    "Admin",
                    "Content",
                    "Finance",
                    "Marketing",
                    "Super Admin",
                  ]}
                  value={autocompleteValue}
                  onChange={(_, newValue) =>
                    setAutocompleteValue(newValue as string | null)
                  }
                  fullWidth
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="User Role"
                      placeholder="Select"
                      required
                    />
                  )}
                />
              </Box>

              {/* Multi Autocomplete with Chips */}
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 1.5, fontWeight: 600 }}
                >
                  Multi-Select Autocomplete with Chips
                </Typography>
                <Autocomplete
                  options={["Samsung", "Visa", "STC", "HSBC", "Jaywan"]}
                  value={autocompleteMultiValue}
                  onChange={(_, newValue) =>
                    setAutocompleteMultiValue(newValue as string[])
                  }
                  multiple
                  fullWidth
                  chipVariant="primary"
                  // renderValue={(value, getTagProps) =>
                  //   value.map((option, index) => (
                  //     <Chip
                  //       label={option}
                  //       {...getTagProps({ index })}
                  //       deleteIcon={<ClearIcon />} // Replace with your desired icon
                  //     />
                  //   ))
                  // }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Select Items"
                      placeholder="Select"
                    />
                  )}
                />
              </Box>

              {/* Additional Autocomplete Examples */}
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 1.5, fontWeight: 600 }}
                >
                  Additional Autocomplete Examples
                </Typography>
                <Autocomplete
                  options={["Option 1", "Option 2", "Option 3"]}
                  freeSolo
                  fullWidth
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Free Solo Autocomplete"
                      placeholder="Type or select"
                      helperText="You can type a custom value"
                    />
                  )}
                />
                <Autocomplete
                  options={["Option 1", "Option 2"]}
                  value="Option 1"
                  disabled
                  fullWidth
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Disabled Autocomplete"
                      helperText="This autocomplete is disabled"
                    />
                  )}
                />
              </Box>

              {/* Fixed Options */}
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 1.5, fontWeight: 600 }}
                >
                  Fixed Options
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 1.5, color: "text.secondary" }}
                >
                  You can fix an option in the input and add any other option as
                  well.
                </Typography>
                <FixedOptionsAutocomplete
                  value={fixedOptionsValue}
                  onChange={setFixedOptionsValue}
                />
              </Box>

              {/* Limit Tags */}
              {/* <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 1.5, fontWeight: 600 }}
                >
                  Limit Tags
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 1.5, color: "text.secondary" }}
                >
                  Use <code style={{ color: "#9c27b0" }}>limitTags</code> prop
                  to limit tags in the input.
                </Typography>
                <LimitTagsAutocomplete />
              </Box> */}
            </Box>
          </CardContent>
        </Card>

        {/* TextField Examples Card */}
        <Card>
          <CardHeader title="Shared TextField Examples" />
          <CardContent>
            <Box
              sx={{
                display: "grid",
                gap: 2.5,
                maxWidth: "420px",
              }}
            >
              {/* Default TextField */}
              <TextField
                label="Full Name"
                placeholder="Enter your name"
                helperText="Default TextField with custom styling"
                fullWidth
              />

              {/* TextField with Icon */}
              <TextField
                label="Email Address"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                error={isEmailInvalid}
                helperText={
                  isEmailInvalid
                    ? "Enter a valid email address"
                    : "We'll only use this to contact you"
                }
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlined fontSize="small" />
                    </InputAdornment>
                  ),
                }}
                fullWidth
              />

              {/* Password TextField */}
              <TextField
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                helperText="Click the icon to toggle visibility"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="Toggle password visibility"
                        onClick={() => setShowPassword((prev) => !prev)}
                        onMouseDown={(e) => e.preventDefault()}
                        edge="end"
                        size="small"
                      >
                        {showPassword ? (
                          <VisibilityOffOutlined fontSize="small" />
                        ) : (
                          <VisibilityOutlined fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                fullWidth
              />

              {/* Multiline TextField (Textarea) */}
              <TextField
                label="Message"
                placeholder="Enter your message"
                multiline
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                helperText={`${message.length} characters`}
                fullWidth
              />
            </Box>
          </CardContent>
        </Card>

        {/* Radio Examples Card */}
        <Card>
          <CardHeader title="Shared Radio Examples" />
          <CardContent>
            <Box
              sx={{
                display: "grid",
                gap: 2.5,
                maxWidth: "800px",
              }}
            >
              {/* <FormControl>
      <FormLabel id="demo-radio-buttons-group-label">Gender</FormLabel>
      <RadioGroup
        aria-labelledby="demo-radio-buttons-group-label"
        defaultValue="female"
        name="radio-buttons-group"
      >
        <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="male" control={<Radio />} label="Male" />
        <FormControlLabel value="other" control={<Radio />} label="Other" />
      </RadioGroup>
    </FormControl> */}

              {/* Basic RadioGroup */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Basic RadioGroup
                </Typography>
                <RadioGroup
                  label="Select an option"
                  value={radioValue}
                  onChange={(event) => setRadioValue(event.target.value)}
                  helperText="Choose one option from the list"
                  name="radio-group-1"
                >
                  <Radio label="Option 1" value="option1" />
                  <Radio label="Option 2" value="option2" />
                  <Radio label="Option 3" value="option3" />
                </RadioGroup>
              </Box>

              {/* Row Layout - Matching Image Style */}
              {/* <Box>
                                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                                  Row Layout (Horizontal)
                                </Typography>
                                <RadioGroup
                                  label="Customer Roles"
                                  value={radioValue}
                                  onChange={(event) => setRadioValue(event.target.value)}
                                  row
                                  color="primary"
                                  name="radio-group-row"
                                >
                                  <Radio label="None" value="none1" />
                                  <Radio label="Customer - Viewer" value="viewer1" />
                                  <Radio label="Customer - Editor" value="editor1" />
                                  <Radio label="Customer - Creator" value="creator1" />
                                </RadioGroup>
                              </Box> */}

              {/* Disabled States */}
              {/* <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Disabled States (Checked & Unchecked)
                </Typography>
                <RadioGroup
                  label="Customer Roles with Disabled Options"
                  value={radioValue}
                  onChange={(event) => setRadioValue(event.target.value)}
                  row
                  color="primary"
                  name="radio-group-disabled"
                >
                  <Radio label="None" value="none2" />
                  <Radio label="Customer - Viewer" value="viewer2" />
                  <Radio label="Customer - Editor" value="editor2" disabled />
                  <Radio label="Customer - Creator" value="creator2" disabled />
                </RadioGroup>
              </Box> */}

              {/* Disabled RadioGroup with Checked Value */}
              {/* <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Disabled RadioGroup (with Checked Value)
                </Typography>
                <RadioGroup
                  label="Disabled Group"
                  value="viewer"
                  disabled
                  row
                  color="primary"
                  helperText="This entire radio group is disabled"
                >
                  <Radio label="None" value="none" />
                  <Radio label="Customer - Viewer" value="viewer" />
                  <Radio label="Customer - Editor" value="editor" />
                  <Radio label="Customer - Creator" value="creator" />
                </RadioGroup>
              </Box> */}

              {/* Color Variants */}
              {/* <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Color Variants
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <RadioGroup
                    label="Primary Color"
                    value={radioValue2}
                    onChange={(event) => setRadioValue2(event.target.value)}
                    row
                    color="primary"
                    name="radio-group-primary"
                  >
                    <Radio label="Option 1" value="primary1" />
                    <Radio label="Option 2" value="primary2" />
                  </RadioGroup>
                  <RadioGroup
                    label="Success Color"
                    value={radioValue2}
                    onChange={(event) => setRadioValue2(event.target.value)}
                    row
                    color="success"
                    name="radio-group-success"
                  >
                    <Radio label="Option 1" value="success1" />
                    <Radio label="Option 2" value="success2" />
                  </RadioGroup>
                  <RadioGroup
                    label="Error Color"
                    value={radioValue2}
                    onChange={(event) => setRadioValue2(event.target.value)}
                    row
                    color="error"
                    name="radio-group-error"
                  >
                    <Radio label="Option 1" value="error1" />
                    <Radio label="Option 2" value="error2" />
                  </RadioGroup>
                </Box>
              </Box> */}

              {/* Error State */}
              {/* <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Error State
                </Typography>
                <RadioGroup
                  label="Select with error state"
                  value={radioValue2}
                  onChange={(event) => setRadioValue2(event.target.value)}
                  error={radioValue2 === ""}
                  helperText={
                    radioValue2 === ""
                      ? "Please select an option"
                      : "Option selected"
                  }
                  row
                  name="radio-group-error-state"
                >
                  <Radio label="Yes" value="yes" />
                  <Radio label="No" value="no" />
                </RadioGroup>
              </Box> */}

              {/* Standalone Radio */}
              {/* <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Standalone Radio
                </Typography>
                <Radio
                  label="Standalone Radio"
                  checked={radioValue === "standalone"}
                  onChange={(_event, checked) =>
                    setRadioValue(checked ? "standalone" : "")
                  }
                  helperText="This is a standalone radio button"
                />
              </Box> */}
            </Box>
          </CardContent>
        </Card>

        {/* Checkbox Examples Card */}
        <Card>
          <CardHeader title="Shared Checkbox Examples" />
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {/* Basic States */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Basic States
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Checkbox
                    label="Checked"
                    checked={checked}
                    onChange={(_event, checked) => setChecked(checked)}
                  />
                  <Checkbox label="Unchecked" />
                  <Checkbox label="Disabled Checked" checked disabled />
                  <Checkbox label="Disabled Unchecked" disabled />
                </Box>
              </Box>

              {/* Controlled and Uncontrolled */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Controlled and Uncontrolled
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 2, color: "text.secondary" }}
                >
                  Manage <code style={{ color: "#9c27b0" }}>checked</code> prop
                  with the help of a state for controlled{" "}
                  <code style={{ color: "#9c27b0" }}>Checkbox</code> and{" "}
                  <code style={{ color: "#9c27b0" }}>defaultChecked</code> prop
                  for uncontrolled{" "}
                  <code style={{ color: "#9c27b0" }}>Checkbox</code>.
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Checkbox
                    label="Controlled"
                    checked={controlledChecked}
                    onChange={(_event, checked) =>
                      setControlledChecked(checked)
                    }
                  />
                  <Checkbox label="Uncontrolled" defaultChecked={false} />
                </Box>
              </Box>

              {/* Colors */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Colors
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 2, color: "text.secondary" }}
                >
                  Use <code style={{ color: "#9c27b0" }}>color</code> prop for
                  different colored checkbox.
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Checkbox
                    label="Primary"
                    color="primary"
                    checked={primaryColor}
                    onChange={(_event, checked) => setPrimaryColor(checked)}
                  />
                  <Checkbox
                    label="Secondary"
                    color="secondary"
                    checked={secondaryColor}
                    onChange={(_event, checked) => setSecondaryColor(checked)}
                  />
                  <Checkbox
                    label="Success"
                    color="success"
                    checked={successColor}
                    onChange={(_event, checked) => setSuccessColor(checked)}
                  />
                  <Checkbox
                    label="Error"
                    color="error"
                    checked={errorColor}
                    onChange={(_event, checked) => setErrorColor(checked)}
                  />
                  <Checkbox
                    label="Warning"
                    color="warning"
                    checked={warningColor}
                    onChange={(_event, checked) => setWarningColor(checked)}
                  />
                  <Checkbox
                    label="Info"
                    color="info"
                    checked={infoColor}
                    onChange={(_event, checked) => setInfoColor(checked)}
                  />
                </Box>
              </Box>

              {/* Custom Icons */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Custom Icons
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 2, color: "text.secondary" }}
                >
                  Use <code style={{ color: "#9c27b0" }}>icon</code> and{" "}
                  <code style={{ color: "#9c27b0" }}>checkedIcon</code> props
                  with <code style={{ color: "#9c27b0" }}>Checkbox</code>{" "}
                  component to change default checkbox icons.
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Checkbox
                    label="Heart"
                    icon={<FavoriteBorder />}
                    checkedIcon={<Favorite />}
                    checked={heartChecked}
                    onChange={(_event, checked) => setHeartChecked(checked)}
                  />
                  <Checkbox
                    label="Star"
                    icon={<StarBorder />}
                    checkedIcon={<Star />}
                    checked={starChecked}
                    onChange={(_event, checked) => setStarChecked(checked)}
                  />
                </Box>
              </Box>

              {/* Additional Examples */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Additional Examples
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Checkbox
                    label="Accept terms and conditions"
                    checked={checkbox1}
                    onChange={(_event, checked) => setCheckbox1(checked)}
                    helperText="You must accept the terms to continue"
                  />

                  <Checkbox
                    label="Enable notifications"
                    checked={checkbox3}
                    onChange={(_event, checked) => setCheckbox3(checked)}
                    error={!checkbox3}
                    helperText={
                      !checkbox3
                        ? "Notifications are recommended"
                        : "Notifications enabled"
                    }
                  />

                  <Checkbox
                    label="Indeterminate Checkbox"
                    indeterminate={true}
                    helperText="This checkbox is in an indeterminate state"
                  />
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Accordion Examples Card */}
        <Card>
          <CardHeader title="Shared Accordion Examples" />
          <CardContent>
            <Box
              sx={{
                display: "grid",
                gap: 4,
                maxWidth: "600px",
              }}
            >
              {/* Basic Accordion */}
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 1.5, fontWeight: 600 }}
                >
                  Basic Accordion
                </Typography>
                <Accordion
                  items={[
                    {
                      header: "What is Material-UI?",
                      content: (
                        <Typography variant="body2">
                          Material-UI is a popular React UI framework that
                          implements Google's Material Design. It provides a
                          comprehensive set of components and tools for building
                          modern web applications.
                        </Typography>
                      ),
                    },
                    {
                      header: "How do I get started?",
                      content: (
                        <Typography variant="body2">
                          You can install Material-UI using npm or yarn, then
                          import the components you need in your React
                          application. Check the official documentation for
                          detailed setup instructions.
                        </Typography>
                      ),
                    },
                    {
                      header: "Is it free to use?",
                      content: (
                        <Typography variant="body2">
                          Yes, Material-UI is open-source and free to use under
                          the MIT license. There is also a premium version with
                          additional components and features.
                        </Typography>
                      ),
                    },
                  ]}
                />
              </Box>

              {/* Allow Multiple Expanded */}
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 1.5, fontWeight: 600 }}
                >
                  Multiple Items Expanded
                </Typography>
                <Accordion
                  allowMultiple
                  items={[
                    {
                      header: "Account Settings",
                      content: (
                        <Typography variant="body2">
                          Manage your account preferences, privacy settings, and
                          security options here.
                        </Typography>
                      ),
                      defaultExpanded: true,
                    },
                    {
                      header: "Notifications",
                      content: (
                        <Typography variant="body2">
                          Configure how and when you receive notifications from
                          the application.
                        </Typography>
                      ),
                    },
                    {
                      header: "Billing & Subscription",
                      content: (
                        <Typography variant="body2">
                          View your billing history, update payment methods, and
                          manage your subscription plan.
                        </Typography>
                      ),
                    },
                  ]}
                />
              </Box>
              {/* Flat Variant */}
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 1.5, fontWeight: 600 }}
                >
                  Flat Variant (No Shadow)
                </Typography>
                <Accordion
                  flat
                  items={[
                    {
                      header: "Flat Accordion Item 1",
                      content: (
                        <Typography variant="body2">
                          This accordion has no elevation or shadow, providing a
                          flatter appearance.
                        </Typography>
                      ),
                    },
                    {
                      header: "Flat Accordion Item 2",
                      content: (
                        <Typography variant="body2">
                          Useful for designs that prefer minimal visual depth
                          and emphasis.
                        </Typography>
                      ),
                    },
                  ]}
                />
              </Box>

              {/* With Disabled Item */}
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 1.5, fontWeight: 600 }}
                >
                  With Disabled Item
                </Typography>
                <Accordion
                  items={[
                    {
                      header: "Available Item",
                      content: (
                        <Typography variant="body2">
                          This item is enabled and can be expanded.
                        </Typography>
                      ),
                    },
                    {
                      header: "Disabled Item",
                      content: (
                        <Typography variant="body2">
                          This content won't be accessible because the item is
                          disabled.
                        </Typography>
                      ),
                      disabled: true,
                    },
                    {
                      header: "Another Available Item",
                      content: (
                        <Typography variant="body2">
                          This item is also enabled and functional.
                        </Typography>
                      ),
                    },
                  ]}
                />
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Avatar Examples Card */}
        <Card>
          <CardHeader title="Shared Avatar Examples" />
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {/* Image Avatars */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Image Avatars
                </Typography>
                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <Avatar
                    alt="User 1"
                    src="https://mui.com/static/images/avatar/1.jpg"
                  />
                  <Avatar
                    alt="User 2"
                    src="https://mui.com/static/images/avatar/2.jpg"
                    sx={{ width: 56, height: 56 }}
                  />
                  <Avatar
                    alt="User 3"
                    src="https://mui.com/static/images/avatar/3.jpg"
                    sx={{ width: 80, height: 80 }}
                  />
                </Box>
              </Box>

              {/* Letter Avatars */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Letter Avatars (Manual Initials)
                </Typography>
                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <Avatar
                    sx={{
                      backgroundColor: theme.palette.customColors.avatarBg,
                      color: theme.palette.text.secondary,
                    }}
                  >
                    IJ
                  </Avatar>
                  {/* Testing: Avatar with backgroundColor and color from theme overrides */}
                  <Avatar
                    sx={{
                      backgroundColor: theme.palette.customColors.avatarBg,
                      color: theme.palette.text.secondary,
                    }}
                  >
                    TS
                  </Avatar>
                </Box>
              </Box>

              {/* Avatar Variants */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Avatar Shapes
                </Typography>
                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <Avatar
                    variant="rounded"
                    sx={{
                      backgroundColor: theme.palette.customColors.avatarBg,
                      color: theme.palette.text.secondary,
                    }}
                  >
                    R
                  </Avatar>
                  <Avatar
                    variant="square"
                    sx={{
                      backgroundColor: theme.palette.customColors.avatarBg,
                      color: theme.palette.text.secondary,
                    }}
                  >
                    S
                  </Avatar>
                  {/* Testing: Avatar with backgroundColor and color from theme overrides */}
                  <Avatar
                    variant="circular"
                    sx={{
                      backgroundColor: theme.palette.customColors.avatarBg,
                      color: theme.palette.text.secondary,
                    }}
                  >
                    T
                  </Avatar>
                </Box>
              </Box>

              {/* Avatar Group */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Avatar Group (with Pull-Up Effect)
                </Typography>
                <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
                  <AvatarGroup max={4} pullUp>
                    <Avatar
                      alt="User 1"
                      src="https://mui.com/static/images/avatar/1.jpg"
                    />
                    <Avatar
                      alt="User 2"
                      src="https://mui.com/static/images/avatar/2.jpg"
                    />
                    <Avatar
                      alt="User 3"
                      src="https://mui.com/static/images/avatar/3.jpg"
                    />
                    <Avatar name="User 4" />
                    <Avatar name="User 5" />
                  </AvatarGroup>
                </Box>
              </Box>

              {/* Avatar Group with Letters */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Avatar Group with Letter Avatars
                </Typography>
                <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
                  <AvatarGroup max={5} pullUp>
                    <Avatar name="John Doe" />
                    <Avatar name="Jane Smith" />
                    <Avatar name="Alice Brown" />
                    <Avatar name="Bob Wilson" />
                    <Avatar name="Charlie Davis" />
                    <Avatar name="Diana Miller" />
                  </AvatarGroup>
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Badge Examples Card */}
        <Card>
          <CardHeader title="Shared Badge Examples" />
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {/* Basic Badges */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Basic Badges with Icons
                </Typography>
                <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
                  <Badge badgeContent={4} color="primary">
                    <Mail />
                  </Badge>
                  <Badge badgeContent={10} color="secondary">
                    <Notifications />
                  </Badge>
                  <Badge badgeContent={99} color="error">
                    <ShoppingCart />
                  </Badge>
                </Box>
              </Box>

              {/* Badge Colors */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Badge Colors
                </Typography>
                <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
                  <Badge badgeContent={4} color="default">
                    <Avatar>U</Avatar>
                  </Badge>
                  <Badge badgeContent={4} color="primary">
                    <Avatar>U</Avatar>
                  </Badge>
                  <Badge badgeContent={4} color="secondary">
                    <Avatar>U</Avatar>
                  </Badge>
                  <Badge badgeContent={4} color="success">
                    <Avatar>U</Avatar>
                  </Badge>
                  <Badge badgeContent={4} color="error">
                    <Avatar>U</Avatar>
                  </Badge>
                  <Badge badgeContent={4} color="warning">
                    <Avatar>U</Avatar>
                  </Badge>
                  <Badge badgeContent={4} color="info">
                    <Avatar>U</Avatar>
                  </Badge>
                </Box>
              </Box>

              {/* Dot Badge */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Dot Badge Variant
                </Typography>
                <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
                  <Badge variant="dot" color="primary">
                    <Mail />
                  </Badge>
                  <Badge variant="dot" color="error">
                    <Notifications />
                  </Badge>
                  <Badge variant="dot" color="success">
                    <ShoppingCart />
                  </Badge>
                </Box>
              </Box>

              {/* Badge with Max */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Badge with Max Value
                </Typography>
                <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
                  <Badge badgeContent={100} max={99} color="primary">
                    <Mail />
                  </Badge>
                  <Badge badgeContent={1000} max={999} color="error">
                    <Notifications />
                  </Badge>
                </Box>
              </Box>

              {/* Badge with ShowZero */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Badge with ShowZero
                </Typography>
                <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
                  <Badge badgeContent={0} color="primary">
                    <Mail />
                  </Badge>
                  <Badge badgeContent={0} showZero color="primary">
                    <Notifications />
                  </Badge>
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Form Examples Card */}
        <Card>
          <CardHeader title="Shared Form Examples" />
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {/* Basic Form */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Basic Form with Validation
                </Typography>
                <Form<{ name: string; email: string }>
                  defaultValues={{ name: "", email: "" }}
                  onSubmit={async (data) => {
                    console.log("Form submitted:", data);
                    alert(`Form submitted: ${JSON.stringify(data, null, 2)}`);
                  }}
                  sx={{ maxWidth: "420px" }}
                >
                  {({ register, formState: { errors } }) => (
                    <>
                      <TextField
                        label="Full Name"
                        placeholder="Enter your name"
                        {...register("name", {
                          required: "Name is required",
                          minLength: {
                            value: 2,
                            message: "Name must be at least 2 characters",
                          },
                        })}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                        fullWidth
                      />
                      <TextField
                        label="Email Address"
                        type="email"
                        placeholder="you@example.com"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address",
                          },
                        })}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                        fullWidth
                      />
                      <Button type="submit" variant="contained" fullWidth>
                        Submit Form
                      </Button>
                    </>
                  )}
                </Form>
              </Box>

              {/* Form with Multiple Fields */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Form with Multiple Field Types
                </Typography>
                <Form<{
                  username: string;
                  password: string;
                  remember: boolean;
                }>
                  defaultValues={{
                    username: "",
                    password: "",
                    remember: false,
                  }}
                  onSubmit={async (data) => {
                    console.log("Login form submitted:", data);
                    alert(`Login: ${JSON.stringify(data, null, 2)}`);
                  }}
                  sx={{ maxWidth: "420px" }}
                >
                  {({ register, formState: { errors } }) => (
                    <>
                      <TextField
                        label="Username"
                        placeholder="Enter username"
                        {...register("username", {
                          required: "Username is required",
                        })}
                        error={!!errors.username}
                        helperText={errors.username?.message}
                        fullWidth
                      />
                      <TextField
                        label="Password"
                        type="password"
                        placeholder="Enter password"
                        {...register("password", {
                          required: "Password is required",
                          minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                          },
                        })}
                        error={!!errors.password}
                        helperText={errors.password?.message}
                        fullWidth
                      />
                      <Checkbox label="Remember me" {...register("remember")} />
                      <Button type="submit" variant="contained" fullWidth>
                        Login
                      </Button>
                    </>
                  )}
                </Form>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Stepper Examples Card */}
        <Card>
          <CardHeader title="Stepper Component Examples" />
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {/* Permission Details Stepper Example */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Permission Details Stepper (Based on Image Reference)
                </Typography>
                <Stepper
                  steps={[
                    { title: "Permission Details" },
                    { title: "Access Permissions" },
                  ]}
                  activeStep={stepperActiveStep}
                  // onBack={() => setStepperActiveStep((prev) => Math.max(0, prev - 1))}
                  onNext={() => {
                    if (stepperActiveStep < 1) {
                      setStepperActiveStep((prev) => prev + 1);
                    } else {
                      console.log("Form Submitted!");
                      alert("Form Submitted Successfully!");
                      // Reset form
                      setStepperActiveStep(0);
                      setPermissionName("");
                      setModule("");
                      setDescription("");
                      setPermissionStatus("Active");
                    }
                  }}
                >
                  {stepperActiveStep === 0 && (
                    <Box
                      sx={{
                        display: "flex",
                        gap: 3,
                        flexDirection: { xs: "column", md: "row" },
                      }}
                    >
                      {/* Details Panel */}
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{ mb: 3, fontWeight: 600 }}
                        >
                          Details
                        </Typography>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 3,
                          }}
                        >
                          <TextField
                            label="Permission Name *"
                            placeholder="e.g Customer - Viewer"
                            value={permissionName}
                            onChange={(e) => setPermissionName(e.target.value)}
                            required
                          />
                          <TextField
                            label="Description"
                            placeholder="Write description here..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            multiline
                            rows={4}
                            inputProps={{ maxLength: 100 }}
                            helperText={`${description.length}/100`}
                          />
                        </Box>
                      </Box>

                      {/* Status Panel */}
                      {/* <Box sx={{ flex: { xs: 1, md: 0.4 } }}>
                        <Typography
                          variant="h6"
                          sx={{ mb: 3, fontWeight: 600 }}
                        >
                          Status
                        </Typography>
                        <Select
                          label="Select *"
                          value={permissionStatus}
                          onChange={(e) =>
                            setPermissionStatus(e.target.value as string)
                          }
                          required
                        >
                          <MenuItem value="Active">Active</MenuItem>
                          <MenuItem value="Inactive">Inactive</MenuItem>
                        </Select>
                      </Box> */}
                    </Box>
                  )}

                  {stepperActiveStep === 1 && (
                    <Box>
                      <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                        Access Permissions
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "text.secondary" }}
                      >
                        Step 2 content would go here. This is where you would
                        add your access permissions form fields.
                      </Typography>
                    </Box>
                  )}
                </Stepper>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Toast Examples Card */}
        <Card>
          <CardHeader title="Toast Component Examples" />
          <CardContent>
            <Typography variant="body2" sx={{ mb: 2, color: "text.secondary" }}>
              Click the buttons below to see different styled toast
              notifications.
            </Typography>
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Button
                variant="contained"
                color="success"
                onClick={() => setShowSuccessToast(true)}
              >
                Show Success Toast
              </Button>
              <Button
                variant="contained"
                color="error"
                onClick={() => setShowErrorToast(true)}
              >
                Show Error Toast
              </Button>
              <Button
                variant="contained"
                color="warning"
                onClick={() => setShowWarningToast(true)}
              >
                Show Warning Toast
              </Button>
              <Button
                variant="contained"
                color="info"
                onClick={() => setShowInfoToast(true)}
              >
                Show Info Toast
              </Button>
            </Box>

            {/* Toast Container - Positioned fixed for visibility */}
            <Box
              sx={{
                position: "fixed",
                top: 20,
                right: 20,
                zIndex: 9999,
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              {/* Success Toast */}
              {showSuccessToast && (
                <Toast
                  variant="success"
                  title="Success"
                  description="You have successfully created the user."
                  buttonText="View User Detail"
                  onButtonClick={() => {
                    console.log("View user detail clicked");
                    setShowSuccessToast(false);
                  }}
                  onClose={() => setShowSuccessToast(false)}
                  // sx={{
                  //   boxShadow: "0px 4px 12px rgba(76, 175, 80, 0.3)",
                  // }}
                />
              )}

              {/* Error Toast */}
              {showErrorToast && (
                <Toast
                  variant="error"
                  title="Error"
                  description="Failed to save the changes. Please try again."
                  buttonText="Retry"
                  onButtonClick={() => {
                    console.log("Retry clicked");
                    setShowErrorToast(false);
                  }}
                  onClose={() => setShowErrorToast(false)}
                  // sx={{
                  //   boxShadow: "0px 4px 12px rgba(244, 67, 54, 0.3)",
                  // }}
                  iconSx={{
                    width: 48,
                    height: 48,
                  }}
                  titleSx={{
                    fontSize: "1.1rem",
                    fontWeight: 700,
                  }}
                  // buttonSx={{
                  //   backgroundColor: "#c62828",
                  //   "&:hover": {
                  //     backgroundColor: "#b71c1c",
                  //   },
                  // }}
                />
              )}

              {/* Warning Toast */}
              {showWarningToast && (
                <Toast
                  variant="warning"
                  title="Warning"
                  description="Your session will expire in 5 minutes."
                  buttonText="Extend Session"
                  onButtonClick={() => {
                    console.log("Extend session clicked");
                    setShowWarningToast(false);
                  }}
                  onClose={() => setShowWarningToast(false)}
                  // sx={{
                  //   boxShadow: "0px 4px 12px rgba(255, 152, 0, 0.3)",
                  //   backgroundColor: "#fff8e1",
                  // }}
                  titleSx={{
                    color: "#e65100",
                  }}
                  descriptionSx={{
                    color: "#f57c00",
                  }}
                  // buttonSx={{
                  //   backgroundColor: "#f57c00",
                  //   "&:hover": {
                  //     backgroundColor: "#e65100",
                  //   },
                  // }}
                />
              )}

              {/* Info Toast */}
              {showInfoToast && (
                <Toast
                  variant="info"
                  title="Information"
                  description="New features are available. Check them out!"
                  buttonText="Learn More"
                  onButtonClick={() => {
                    console.log("Learn more clicked");
                    setShowInfoToast(false);
                  }}
                  buttonText2="Cancel"
                  onButtonClick2={() => {
                    console.log("Cancel clicked");
                    setShowInfoToast(false);
                  }}
                  onClose={() => setShowInfoToast(false)}
                  sx={{
                    boxShadow: "0px 4px 12px rgba(33, 150, 243, 0.3)",
                    maxWidth: 450,
                  }}
                  iconSx={{
                    borderRadius: "50%",
                    width: 44,
                    height: 44,
                  }}
                  titleSx={{
                    color: "#1565c0",
                  }}
                  descriptionSx={{
                    fontSize: "0.9rem",
                  }}
                  buttonSx={{
                    backgroundColor: "#1976d2",
                    "&:hover": {
                      backgroundColor: "#1565c0",
                    },
                    borderRadius: 2,
                  }}
                />
              )}
            </Box>
          </CardContent>
        </Card>

        {/* Confirmation Modal Examples */}
        <Card sx={{ mb: 4 }}>
          <CardHeader title="Confirmation Modal" />
          <CardContent>
            <Typography variant="body2" sx={{ mb: 3, color: "text.secondary" }}>
              Confirmation modals use theme colors by default (primary for
              primary button, secondary for secondary button). Colors can be
              overridden via the color prop or sx prop.
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => setShowCreateModal(true)}
              >
                Open Create Confirmation
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={() => setShowDiscardModal(true)}
              >
                Open Discard Confirmation
              </Button>
            </Box>

            {/* Create User Role Confirmation Modal - Using default theme colors */}
            <ConfirmationModal
              open={showCreateModal}
              onClose={() => setShowCreateModal(false)}
              title="Create User Role"
              description="Would you like to create this User Role ?"
              maxWidth="sm"
              primaryButton={{
                label: "Create",
                variant: "contained",
                onClick: () => {
                  console.log("Create clicked");
                  setShowCreateModal(false);
                },
                // Uses 'primary' theme color by default
              }}
              secondaryButton={{
                label: "Cancel",
                variant: "contained",
                onClick: () => setShowCreateModal(false),
                // Uses 'secondary' theme color by default
              }}
            />

            {/* Discard Changes Confirmation Modal - Using default theme colors */}
            <ConfirmationModal
              maxWidth="sm"
              open={showDiscardModal}
              onClose={() => setShowDiscardModal(false)}
              title="Discard Changes"
              description="Are you sure you want to discard, your unsaved changes will be lost."
              primaryButton={{
                label: "Continue",
                variant: "contained",
                onClick: () => {
                  console.log("Continue clicked");
                  setShowDiscardModal(false);
                },
                // Uses 'primary' theme color by default
              }}
              secondaryButton={{
                label: "Cancel",
                variant: "contained",
                onClick: () => setShowDiscardModal(false),
                // Uses 'secondary' theme color by default
              }}
            />
          </CardContent>
        </Card>

        {/* FilterDropdown Examples Card */}
        <Card sx={{ mb: 4 }}>
          <CardHeader title="FilterDropdown Component Examples" />
          <CardContent>
            <Typography variant="body2" sx={{ mb: 3, color: "text.secondary" }}>
              A configurable filter dropdown component with searchable checkbox
              options. Each FilterDropdown represents a single filter group.
              Search and clear all functionality can be enabled/disabled.
              Includes debounced search for performance optimization.
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {/* User Roles FilterDropdown - With Search */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  User Roles Filter (With Search) - Opens on Button Click
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 2, color: "text.secondary" }}
                >
                  This example matches the first image design with search
                  enabled and clear all functionality. Click the filter button
                  to open the dropdown.
                </Typography>
                <Box>
                  <Button
                    variant="outlined"
                    startIcon={<FilterList />}
                    onClick={handleRolesClick}
                    sx={{ mb: 2 }}
                  >
                    Filter User Roles
                    {rolesSelected.length > 0 && (
                      <Chip
                        label={rolesSelected.length}
                        size="small"
                        color="primary"
                        sx={{ ml: 1, height: 20 }}
                      />
                    )}
                  </Button>
                  <Popover
                    open={rolesOpen}
                    anchorEl={rolesAnchorEl}
                    onClose={handleRolesClose}
                    anchorOrigin={{
                      vertical: "bottom",
                      horizontal: "left",
                    }}
                    transformOrigin={{
                      vertical: "top",
                      horizontal: "left",
                    }}
                    PaperProps={{
                      sx: {
                        mt: 1,
                        maxWidth: "400px",
                      },
                    }}
                  >
                    <FilterDropdown
                      title="User Roles"
                      options={[
                        { id: "admin", label: "Admin" },
                        { id: "content", label: "Content" },
                        { id: "finance", label: "Finance" },
                        { id: "marketing", label: "Marketing" },
                        { id: "super-admin", label: "Super Admin" },
                        { id: "editor", label: "Editor" },
                        { id: "viewer", label: "Viewer" },
                      ]}
                      selectedValues={rolesSelected}
                      onChange={(newValues) => {
                        setRolesSelected(newValues);
                        console.log("Roles changed:", newValues);
                      }}
                      enableSearch={true}
                      enableClearAll={true}
                      searchPlaceholder="Search"
                      color="primary"
                      checkboxSize="medium"
                      searchDebounceDelay={300}
                    />
                  </Popover>
                </Box>
              </Box>

              {/* Status FilterDropdown - Without Search */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Status Filter (Without Search) - Opens on Button Click
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 2, color: "text.secondary" }}
                >
                  This example matches the second image design without search,
                  showing only checkboxes with clear all functionality. Click
                  the filter button to open the dropdown.
                </Typography>
                <Box>
                  <Button
                    variant="outlined"
                    startIcon={<FilterList />}
                    onClick={handleStatusClick}
                    sx={{ mb: 2 }}
                  >
                    Filter Status
                    {statusSelected.length > 0 && (
                      <Chip
                        label={statusSelected.length}
                        size="small"
                        color="primary"
                        sx={{ ml: 1, height: 20 }}
                      />
                    )}
                  </Button>
                  <Popover
                    open={statusOpen}
                    anchorEl={statusAnchorEl}
                    onClose={handleStatusClose}
                    anchorOrigin={{
                      vertical: "bottom",
                      horizontal: "left",
                    }}
                    transformOrigin={{
                      vertical: "top",
                      horizontal: "left",
                    }}
                    PaperProps={{
                      sx: {
                        mt: 1,
                        maxWidth: "400px",
                      },
                    }}
                  >
                    <FilterDropdown
                      title="Status"
                      options={[
                        { id: "invited", label: "Invited" },
                        { id: "active", label: "Active" },
                        { id: "expired", label: "Expired" },
                        { id: "suspended", label: "Suspended" },
                        { id: "locked", label: "Locked" },
                      ]}
                      selectedValues={statusSelected}
                      onChange={(newValues) => {
                        setStatusSelected(newValues);
                        console.log("Status changed:", newValues);
                      }}
                      enableSearch={false}
                      enableClearAll={true}
                      color="primary"
                      checkboxSize="medium"
                    />
                  </Popover>
                </Box>
              </Box>

              {/* FilterDropdown with Custom Debounce */}
              {/* <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  FilterDropdown with Custom Debounce Delay
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 2, color: "text.secondary" }}
                >
                  This example uses a faster debounce delay (150ms) for more
                  responsive search filtering.
                </Typography>
                <Box sx={{ maxWidth: "400px" }}>
                  <FilterDropdown
                    title="Categories"
                    options={[
                      { id: "electronics", label: "Electronics" },
                      { id: "clothing", label: "Clothing" },
                      { id: "books", label: "Books" },
                      { id: "home", label: "Home & Garden" },
                      { id: "sports", label: "Sports" },
                      { id: "toys", label: "Toys" },
                    ]}
                    selectedValues={[] as (string | number)[]}
                    onChange={(newValues) => {
                      console.log("Categories changed:", newValues);
                    }}
                    enableSearch={true}
                    enableClearAll={true}
                    searchPlaceholder="Search categories"
                    searchDebounceDelay={150}
                    color="primary"
                  />
                </Box>
              </Box> */}

              {/* FilterDropdown with Disabled Options */}
              {/* <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  FilterDropdown with Disabled Options
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 2, color: "text.secondary" }}
                >
                  Individual options can be disabled. This is useful for showing
                  unavailable or restricted options.
                </Typography>
                <Box sx={{ maxWidth: "400px" }}>
                  <FilterDropdown
                    title="Subscription Plans"
                    options={[
                      { id: "free", label: "Free Plan" },
                      { id: "basic", label: "Basic Plan" },
                      { id: "premium", label: "Premium Plan" },
                      {
                        id: "enterprise",
                        label: "Enterprise Plan",
                        disabled: true,
                      },
                      {
                        id: "custom",
                        label: "Custom Plan",
                        disabled: true,
                      },
                    ]}
                    selectedValues={[] as (string | number)[]}
                    onChange={(newValues) => {
                      console.log("Plans changed:", newValues);
                    }}
                    enableSearch={true}
                    enableClearAll={true}
                    color="primary"
                  />
                </Box>
              </Box> */}
            </Box>
          </CardContent>
        </Card>

        {/* DataGrid Examples */}
        <Card sx={{ mb: 4 }}>
          <CardHeader title="DataGrid Component" />
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {/* Example 1: User Management Table */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Example 1: User Management Table (with Filters & Pagination)
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 2, color: "text.secondary" }}
                >
                  A complete user management table with row selection, filters,
                  and pagination.
                </Typography>
                <DataGridExample1 />
              </Box>

              {/* Example 2: Permissions Table */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Example 2: Permissions Table (Checkbox Columns)
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 2, color: "text.secondary" }}
                >
                  A permissions table with checkbox columns for each permission
                  type.
                </Typography>
                <DataGridExample2 />
              </Box>

              {/* Example 3: Simple Table with Truncation */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                  Example 3: Simple Table (Striped Rows & Truncation)
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 2, color: "text.secondary" }}
                >
                  A simple table with striped rows and text truncation for long
                  content.
                </Typography>
                <DataGridExample3 />
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

// DataGrid Example Components
const DataGridExample1 = () => {
  const [selectedRows, setSelectedRows] = useState<(string | number)[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [roleFilter, setRoleFilter] = useState<(string | number)[]>([]);
  const [statusFilter, setStatusFilter] = useState<(string | number)[]>([]);
  const [createdOnStartDate, setCreatedOnStartDate] = useState<Date | null>(
    null
  );
  const [createdOnEndDate, setCreatedOnEndDate] = useState<Date | null>(null);
  const [lastActiveStartDate, setLastActiveStartDate] = useState<Date | null>(
    null
  );
  const [lastActiveEndDate, setLastActiveEndDate] = useState<Date | null>(null);

  const users = [
    {
      id: 1,
      name: "Jamal Kerrod",
      email: "Marge.Jacobson@gmail.com",
      role: "CS - Internal - Limited",
      status: "Active",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "14/03/21, 8:43 PM",
    },
    {
      id: 2,
      name: "Shamus Tuttle",
      email: "Nicklaus.Balistreri24@hotmail.com",
      role: "CS - Internal - Full Access",
      status: "Invited",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "NA",
    },
    {
      id: 3,
      name: "Devonne Wallbridge",
      email: "Michale_Goldner@gmail.com",
      role: "B2C Sales",
      status: "Locked",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "14/03/21, 8:43 PM",
    },
    {
      id: 4,
      name: "Ariella Filippyev",
      email: "Gus43@yahoo.com",
      role: "B2B Sales",
      status: "Expired",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "14/03/21, 8:43 PM",
    },
    {
      id: 5,
      name: "Lutero Aloshechkin",
      email: "Alaina.Dicki@yahoo.com",
      role: "B2C Marketing",
      status: "Suspended",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "14/03/21, 8:43 PM",
    },
    {
      id: 1,
      name: "Jamal Kerrod",
      email: "Marge.Jacobson@gmail.com",
      role: "CS - Internal - Limited",
      status: "Active",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "14/03/21, 8:43 PM",
    },
    {
      id: 2,
      name: "Shamus Tuttle",
      email: "Nicklaus.Balistreri24@hotmail.com",
      role: "CS - Internal - Full Access",
      status: "Invited",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "NA",
    },
    {
      id: 3,
      name: "Devonne Wallbridge",
      email: "Michale_Goldner@gmail.com",
      role: "B2C Sales",
      status: "Locked",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "14/03/21, 8:43 PM",
    },
    {
      id: 4,
      name: "Ariella Filippyev",
      email: "Gus43@yahoo.com",
      role: "B2B Sales",
      status: "Expired",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "14/03/21, 8:43 PM",
    },
    {
      id: 5,
      name: "Lutero Aloshechkin",
      email: "Alaina.Dicki@yahoo.com",
      role: "B2C Marketing",
      status: "Suspended",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "14/03/21, 8:43 PM",
    },
    {
      id: 1,
      name: "Jamal Kerrod",
      email: "Marge.Jacobson@gmail.com",
      role: "CS - Internal - Limited",
      status: "Active",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "14/03/21, 8:43 PM",
    },
    {
      id: 2,
      name: "Shamus Tuttle",
      email: "Nicklaus.Balistreri24@hotmail.com",
      role: "CS - Internal - Full Access",
      status: "Invited",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "NA",
    },
    {
      id: 3,
      name: "Devonne Wallbridge",
      email: "Michale_Goldner@gmail.com",
      role: "B2C Sales",
      status: "Locked",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "14/03/21, 8:43 PM",
    },
    {
      id: 4,
      name: "Ariella Filippyev",
      email: "Gus43@yahoo.com",
      role: "B2B Sales",
      status: "Expired",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "14/03/21, 8:43 PM",
    },
    {
      id: 5,
      name: "Lutero Aloshechkin",
      email: "Alaina.Dicki@yahoo.com",
      role: "B2C Marketing",
      status: "Suspended",
      createdOn: "14/03/21, 8:43 PM",
      lastActive: "14/03/21, 8:43 PM",
    },
  ];

  const roleOptions = [
    { id: "cs-internal-limited", label: "CS - Internal - Limited" },
    { id: "cs-internal-full", label: "CS - Internal - Full Access" },
    { id: "b2c-sales", label: "B2C Sales" },
    { id: "b2b-sales", label: "B2B Sales" },
    { id: "b2c-marketing", label: "B2C Marketing" },
    { id: "content-manager", label: "Content Manager" },
    { id: "finance", label: "Finance" },
    { id: "super-admin", label: "Super admin" },
  ];

  const statusOptions = [
    { id: "active", label: "Active" },
    { id: "invited", label: "Invited" },
    { id: "locked", label: "Locked" },
    { id: "expired", label: "Expired" },
    { id: "suspended", label: "Suspended" },
  ];

  const getStatusColor = (
    status: string
  ): "success" | "info" | "error" | "warning" | "default" => {
    switch (status.toLowerCase()) {
      case "active":
        return "success";
      case "invited":
        return "info";
      case "locked":
        return "error";
      case "expired":
        return "warning";
      case "suspended":
        return "default";
      default:
        return "default";
    }
  };

  const columns: DataGridColumn[] = [
    {
      field: "name",
      headerName: "USER",
      minWidth: 250,
      filter: { type: "none" },
      renderCell: (_value: any, row: any) => (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Avatar
            sx={{
              width: 38,
              height: 38,
              bgcolor: "primary.light",
              color: "primary.main",
              fontSize: (theme) => theme.typography.h6.fontSize,
            }}
          >
            {row.name
              .split(" ")
              .map((n: string) => n[0])
              .join("")}
          </Avatar>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
            <Typography
              variant="body2"
              sx={{ fontWeight: 500, lineHeight: 1.2 }}
            >
              {row.name}
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", margin: 0, lineHeight: 1.2 }}
            >
              {row.email}
            </Typography>
          </Box>
        </Box>
      ),
    },
    {
      field: "role",
      headerName: "USER ROLE",
      minWidth: 200,
      filter: {
        type: "dropdown",
        options: roleOptions,
        selectedValues: roleFilter,
        onChange: setRoleFilter,
      },
      renderCell: (value: any) => (
        <Chip
          label={value}
          size="small"
          sx={{
            backgroundColor: "grey.100",
            color: "text.primary",
            fontSize: "0.75rem",
            height: "24px",
            borderRadius: "12px",
          }}
        />
      ),
    },
    {
      field: "createdOn",
      headerName: "CREATED ON",
      width: 150,
      minWidth: 200,
      filter: {
        type: "date" as const,
        startDate: createdOnStartDate,
        endDate: createdOnEndDate,
        onDateChange: (startDate: Date | null, endDate: Date | null) => {
          setCreatedOnStartDate(startDate);
          setCreatedOnEndDate(endDate);
        },
      } as unknown as ColumnFilter,
      align: "left",
    },
    {
      field: "lastActive",
      headerName: "LAST ACTIVE",
      width: 150,
      minWidth: 200,
      filter: {
        type: "date" as const,
        startDate: lastActiveStartDate,
        endDate: lastActiveEndDate,
        onDateChange: (startDate: Date | null, endDate: Date | null) => {
          setLastActiveStartDate(startDate);
          setLastActiveEndDate(endDate);
        },
      } as unknown as ColumnFilter,
      align: "center",
    },
    {
      field: "status",
      headerName: "STATUS",
      width: 150,
      minWidth: 200,
      filter: {
        type: "dropdown",
        options: statusOptions,
        selectedValues: statusFilter,
        onChange: setStatusFilter,
      },
      renderCell: (value: any) => (
        <Chip
          label={value}
          color={getStatusColor(value)}
          size="small"
          sx={{
            fontSize: "0.75rem",
            height: "24px",
            borderRadius: "12px",
            textTransform: "capitalize",
          }}
        />
      ),
    },
  ];

  const pagination: DataGridPagination = {
    page,
    count: 5,
    pageSize,
    total: users.length,
    onPageChange: setPage,
    onPageSizeChange: setPageSize,
    pageSizeOptions: [10, 25, 50],
  };

  return (
    <DataGrid
      columns={columns}
      rows={users}
      enableRowSelection
      selectedRows={selectedRows}
      onSelectionChange={setSelectedRows}
      rowColorMode="striped"
      enablePagination
      pagination={pagination}
      scrollable={true}
    />
  );
};

const DataGridExample2 = () => {
  const permissions = [
    {
      id: "1",
      type: "New customer sign up",
      fullAccess: true,
      view: true,
      create: true,
      edit: true,
      delete: true,
      upload: true,
      export: true,
    },
    {
      id: "2",
      type: "Customer account password reset",
      fullAccess: true,
      view: true,
      create: true,
      edit: true,
      delete: true,
      upload: true,
      export: true,
    },
    {
      id: "3",
      type: "Customer account invite",
      fullAccess: false,
      view: false,
      create: false,
      edit: false,
      delete: false,
      upload: false,
      export: false,
    },
    {
      id: "4",
      type: "Export users",
      fullAccess: false,
      view: false,
      create: false,
      edit: false,
      delete: false,
      upload: false,
      export: false,
    },
    {
      id: "5",
      type: "Import users",
      fullAccess: false,
      view: false,
      create: false,
      edit: false,
      delete: false,
      upload: false,
      export: false,
    },
    {
      id: "6",
      type: "Bulk update -users",
      fullAccess: false,
      view: false,
      create: false,
      edit: false,
      delete: false,
      upload: false,
      export: false,
    },
  ];

  const permissionColumns = [
    "FULL ACCESS",
    "VIEW",
    "CREATE",
    "EDIT",
    "DELETE",
    "UPLOAD",
    "EXPORT",
  ];

  const columns: DataGridColumn[] = [
    {
      field: "type",
      headerName: "TYPE",
      minWidth: 250,
      filter: { type: "none" },
    },
    ...permissionColumns.map((col) => ({
      field: col
        .toLowerCase()
        .replace(/\s+/g, "") as keyof (typeof permissions)[0],
      headerName: col,
      minWidth: 100,
      filter: { type: "none" as const },
      isCheckbox: true,
      align: "center" as const,
    })),
  ];

  return (
    <DataGrid
      columns={columns}
      rows={permissions}
      rowColorMode="none"
      enablePagination={false}
      scrollable={true}
    />
  );
};

const DataGridExample3 = () => {
  const data = [
    {
      id: 1,
      name: "John Doe",
      description:
        "This is a very long description that will be truncated because it exceeds the maximum width",
      status: "Active",
    },
    {
      id: 2,
      name: "Jane Smith",
      description: "Short desc",
      status: "Pending",
    },
    {
      id: 3,
      name: "Bob Johnson",
      description:
        "Another very long description that demonstrates text truncation functionality in the DataGrid component",
      status: "Inactive",
    },
  ];

  const columns: DataGridColumn[] = [
    {
      field: "name",
      headerName: "Name",
      minWidth: 150,
    },
    {
      field: "description",
      headerName: "Description",
      minWidth: 200,
      truncate: true,
      maxWidth: 200,
    },
    {
      field: "status",
      headerName: "Status",
      minWidth: 120,
      renderCell: (value: any) => (
        <Chip
          label={value}
          color={
            value === "Active"
              ? "success"
              : value === "Pending"
                ? "warning"
                : "default"
          }
          size="small"
        />
      ),
    },
  ];

  return (
    <DataGrid
      columns={columns}
      rows={data}
      rowColorMode="striped"
      enablePagination={false}
    />
  );
};

// User Permissions Example Component
