import { TextField, FormControl } from "@mui/material";
export default function CustomTextField({ register, fieldId, type, title }) {
  const currentType = type ? type : "text";
  return (
    <FormControl fullWidth>
      <TextField
        type={currentType}
        id="outlined-basic"
        {...register(fieldId)}
        label={title}
        variant="outlined"
      />
    </FormControl>
  );
}
