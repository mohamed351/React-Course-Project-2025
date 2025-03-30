import { useForm, useFieldArray } from "react-hook-form";
import { useState } from "react";

import {
  TextField,
  Container,
  Grid,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  FormHelperText,
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableRow,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import CustomSelect from "./components/CustomSelect";
import CustomDatePicker from "./components/CustomDatePicker";
import CustomTextField from "./components/CustomTextField";
import { storeData, customerData, productList } from "./data";

const schema = z.object({
  note: z.string().min(2, "Name must be at least 2 characters"),
  customerId: z.number({ invalid_type_error: "Customer is Required" }),
  storeId: z.number({ invalid_type_error: "Store is Required" }),
  invoiceDate: z.date(),
  details: z.array(
    z.object({
      productId: z.number({ invalid_type_error: "Product is Required" }),
      barCode: z.string({
        invalid_type_error: "Barcode is Required",
        required_error: "Barcode is Required",
      }),
      quantity: z.number({ invalid_type_error: "Quantity is Required" }),
      price: z.number({ invalid_type_error: "Price is Required" }),
    })
  ),
});

function App() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    getValues,
  } = useForm({
    resolver: zodResolver(schema),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "details",
  });

  const handleEvent = (data) => {
    console.log(data);
  };
  console.log(getValues());

  return (
    <form onSubmit={handleSubmit(handleEvent)}>
      <Container style={{ marginTop: "20px" }}>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <CustomSelect
              title="Customer"
              errors={errors}
              fieldName={"customerId"}
              items={customerData}
              register={register}
            />
          </Grid>

          <Grid item xs={6}>
            <CustomSelect
              title="Store"
              errors={errors}
              fieldName={"storeId"}
              items={storeData}
              register={register}
            />
          </Grid>

          <Grid item xs={6}>
            <CustomDatePicker
              control={control}
              fieldId={"invoiceDate"}
              errors={errors}
              register={register}
              title={"Invoice Date"}
            />
          </Grid>

          <Grid item xs={6}>
            <CustomTextField
              fieldId={"note"}
              register={register}
              title={"Note"}
            />
          </Grid>
          <Grid item xs={12}>
            <div
              style={{
                display: "flex",
                justifyContent: "end",
                marginTop: "10px",
                marginBottom: "10px",
              }}
            >
              <Button variant="contained" onClick={() => append({})}>
                Add
              </Button>
            </div>

            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Product</TableCell>

                  <TableCell>Price</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Total</TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {fields.map((field, index) => {
                  return (
                    <TableRow key={index}>
                      <TableCell>
                        <CustomSelect
                          key={index}
                          fieldName={`details.${index}.productId`}
                          errors={errors}
                          items={productList}
                          title={"Products"}
                          register={register}
                        />
                      </TableCell>
                      <TableCell>
                        <CustomTextField
                          fieldId={`details.${index}.price`}
                          register={register}
                          type={"number"}
                          title={"Price"}
                        ></CustomTextField>
                      </TableCell>

                      <TableCell>
                        <CustomTextField
                          fieldId={`details.${index}.quantity`}
                          register={register}
                          type={"number"}
                          title={"Quantity"}
                        ></CustomTextField>
                      </TableCell>

                      <TableCell>
                        <CustomTextField
                          fieldId={`details.${index}.total`}
                          register={register}
                          type={"total"}
                          title={"total"}
                        ></CustomTextField>
                      </TableCell>

                      <TableCell>
                        <Button onClick={() => remove(index)}>Delete</Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Grid>
        </Grid>

        <Container>
          <Button type="submit" variant="outlined">
            {" "}
            Submit
          </Button>
        </Container>
      </Container>
    </form>
  );
}

export default App;
