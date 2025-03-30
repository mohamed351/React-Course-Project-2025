import { FormControl } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { Controller } from "react-hook-form";
export default function CustomDatePicker({ title, fieldId, control }) {
  return (
    <FormControl fullWidth>
      <Controller
        name={fieldId}
        control={control}
        render={({ field }) => (
          <DatePicker
            label={title}
            value={field.value || null} // Ensure null safety
            onChange={(newValue) => {
              field.onChange(newValue); // Ensure RHF updates state
            }}
            renderInput={(params) => <TextField {...params} />}
          />
        )}
      />
    </FormControl>
  );
}
