import { TextField } from "@mui/material";

const FormInput = ({ label, name, type = "text", value, onChange, error, helperText, ...props }) => {
  return (
    <TextField
      fullWidth
      variant="outlined"
      margin="normal"
      label={label}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      error={!!error}
      helperText={helperText}
      {...props}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "12px", // Thora modern look ke liye
        },
      }}
    />
  );
};

export default FormInput;