import {
  FormControl,
  FormHelperText,
  Select,
  MenuItem,
  InputLabel,
} from "@mui/material";
export default function CustomSelect({
  title,
  register,
  errors,
  fieldName,
  items,
}) {
  return (
    <FormControl fullWidth>
      <InputLabel> {title} </InputLabel>
      <Select
        label={title}
        {...register(fieldName)}
        error={!!errors[fieldName]}
      >
        {items.map((a) => (
          <MenuItem value={a.id} key={a.id}>
            {a.name}
          </MenuItem>
        ))}
      </Select>
      <FormHelperText style={{ color: "red" }}>
        {errors?.[fieldName]?.message}
      </FormHelperText>
    </FormControl>
  );
}
