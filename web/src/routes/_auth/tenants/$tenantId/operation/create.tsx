import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { type ColumnDef, type RowSelectionState } from "@tanstack/react-table";
import {
  Controller,
  useFieldArray,
  useForm,
  type UseFormReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useCreateOperation } from "@/features/operation/queries";
import type { CreateFormOperation } from "@/features/operation/types";
import { createFormOperationSchema } from "@/features/operation/schemas";
import type { Vehicle } from "@/features/vehicle/types";
import { vehicleQuery, vehiclesQuery } from "@/features/vehicle/queries";
import { DataTable } from "@/components/data-table";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/ui/field";
import { Textarea } from "@/ui/textarea";
import { Checkbox } from "@/ui/checkbox";
import { Input } from "@/ui/input";
import { Button } from "@/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/ui/item";
import { Skeleton } from "@/ui/skeleton";
import {
  BanknoteArrowDownIcon,
  BanknoteArrowUpIcon,
  CarIcon,
  FuelIcon,
  GaugeIcon,
  PlusIcon,
  TrashIcon,
  WrenchIcon,
} from "lucide-react";
import { type Category, type CategoryType } from "@/features/category/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";
import { categoriesQuery } from "@/features/category/queries";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/ui/dropdown-menu";

export const Route = createFileRoute(
  "/_auth/tenants/$tenantId/operation/create",
)({
  component: RouteComponent,
});

const OperationEntry = ({
  name,
  legend,
  description,
  form,
  categories,
}: {
  name: CategoryType;
  legend: string;
  description: string;
  form: UseFormReturn<CreateFormOperation>;
  categories: Category[];
}) => {
  const items = useFieldArray({
    control: form.control,
    name,
  });

  console.log("errors", form.formState.errors);

  return (
    <>
      <FieldSet className="gap-4">
        <div className="flex justify-between">
          <div>
            <FieldLegend variant="legend">{legend}</FieldLegend>
            <FieldDescription>{description}</FieldDescription>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              form.setValue("fuel", undefined);
            }}
          >
            Delete
          </Button>
        </div>

        <FieldGroup className="gap-4">
          {items.fields.map((field, index) => (
            <Field key={field.id} className="border-l-8 pl-4">
              <Field className="grid grid-cols-3 gap-4 sm:grid-cols-4">
                <Controller
                  name={`${name}.${index}.quantity`}
                  control={form.control}
                  render={({ field: _field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={_field.name}>Quantity</FieldLabel>
                      <Input
                        {..._field}
                        id={_field.name}
                        aria-invalid={fieldState.invalid}
                        type="number"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name={`${name}.${index}.price`}
                  control={form.control}
                  render={({ field: _field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={_field.name}>Price</FieldLabel>
                      <Input
                        {..._field}
                        id={_field.name}
                        aria-invalid={fieldState.invalid}
                        type="number"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name={`${name}.${index}.total`}
                  control={form.control}
                  render={({ field: _field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={_field.name}>Total</FieldLabel>
                      <Input
                        {..._field}
                        id={_field.name}
                        aria-invalid={fieldState.invalid}
                        type="number"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name={`${name}.${index}.categoryId`}
                  control={form.control}
                  render={({ field: _field, fieldState }) => (
                    <Field
                      data-invalid={fieldState.invalid}
                      className="col-span-3 sm:col-span-1"
                    >
                      <FieldLabel htmlFor={_field.name}>Category</FieldLabel>
                      <Select
                        name={_field.name}
                        value={_field.value}
                        onValueChange={_field.onChange}
                      >
                        <SelectTrigger
                          id={_field.name}
                          aria-invalid={fieldState.invalid}
                          className="line-clamp-1 min-w-30"
                        >
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent position="item-aligned">
                          {categories.map((c) => (
                            <SelectItem key={c.id} value={c.id}>
                              {c.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </Field>

              <Field orientation="horizontal" className="justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => {
                    items.remove(index);
                  }}
                >
                  <TrashIcon />
                </Button>
              </Field>
            </Field>
          ))}

          <Controller
            name={name}
            control={form.control}
            render={({ field: _field, fieldState }) => {
              return (
                <Field data-invalid={fieldState.invalid}>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              );
            }}
          />

          <div className="flex justify-center">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                items.append({
                  categoryId: "",
                  quantity: 1,
                  price: 0,
                  total: 0,
                });
              }}
            >
              <PlusIcon />
            </Button>
          </div>
        </FieldGroup>
      </FieldSet>
      <FieldSeparator />
    </>
  );
};

function RouteComponent() {
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const { tenantId } = Route.useParams();

  const form = useForm<CreateFormOperation>({
    resolver: zodResolver(createFormOperationSchema),
    defaultValues: {
      description: "",
    },
    mode: "onSubmit",
  });

  const odometer = form.watch("odometer");
  const vehicleId = form.watch("vehicleId");
  const fuel = form.watch("fuel");
  const service = form.watch("service");
  const expense = form.watch("expense");
  const income = form.watch("income");

  const { mutate, isPending } = useCreateOperation();

  const onSubmit = (values: CreateFormOperation) => {
    const items = [
      ...(values.fuel ?? []),
      ...(values.service ?? []),
      ...(values.expense ?? []),
      ...(values.income ?? []),
    ];

    mutate(
      {
        tenantId,
        values: {
          vehicleId: values.vehicleId,
          description: values.description,
          odometer: values.odometer,
          items: items.length ? items : undefined,
        },
      },
      {
        onSuccess: () => {
          toast.success("Operation created successfully");
          // TODO: add redirection to the resource created
        },
      },
    );
  };

  const vehicle = useQuery(vehicleQuery(tenantId, vehicleId));
  const vehicles = useQuery(vehiclesQuery(tenantId));

  const categories = useSuspenseQuery(categoriesQuery(tenantId));

  const columns = useMemo((): ColumnDef<Vehicle>[] => {
    return [
      {
        id: "select",
        header: () => "",
        cell: ({ row }) => (
          <div className="flex items-center justify-center">
            <Checkbox
              checked={row.getIsSelected()}
              onCheckedChange={(value) => row.toggleSelected(!!value)}
              aria-label="Select row"
            />
          </div>
        ),
      },
      {
        id: "vehicle",
        header: "Vehicle",
        cell: (props) => (
          <div>
            <p className="text-foreground text-sm/normal">
              {props.row.original.fullName}
            </p>
            <p className="text-muted-foreground text-sm/snug">
              {props.row.original.nickname || "N/A"}
            </p>
          </div>
        ),
      },
      {
        id: "license-plate",
        header: "License Plate",
        cell: (props) => <div>{props.row.original.licensePlate}</div>,
      },
    ];
  }, []);

  const MENU_ITEMS = useMemo(() => {
    return [
      {
        icon: CarIcon,
        label: "Vehicle",
        onSelect: () => {
          form.setValue("vehicleId", "");
        },
      },
      {
        icon: GaugeIcon,
        label: "Odometer",
        onSelect: () => {
          // TODO: replace 0 with the current vehicle odometer
          form.setValue("odometer", 0);
        },
      },
      {
        icon: FuelIcon,
        label: "Fuel",
        onSelect: () => {
          if (!fuel) {
            form.setValue("fuel", []);
          }
        },
      },
      {
        icon: WrenchIcon,
        label: "Service",
        onSelect: () => {
          if (!service) {
            form.setValue("service", []);
          }
        },
      },
      {
        icon: BanknoteArrowDownIcon,
        label: "Expense",
        onSelect: () => {
          if (!expense) {
            form.setValue("expense", []);
          }
        },
      },
      {
        icon: BanknoteArrowUpIcon,
        label: "Income",
        onSelect: () => {
          if (!income) {
            form.setValue("income", []);
          }
        },
      },
    ];
  }, [categories.data]);

  const hasOdometer = odometer || odometer === 0;
  const hasVehicle = vehicleId || vehicleId === "";

  return (
    <main className="mx-auto mb-10 w-full max-w-3xl *:px-6">
      <section className="bg-background sticky top-16 z-10 flex items-start justify-between gap-4 border-b py-6">
        <div className="space-y-4">
          <div className="text-2xl font-semibold">
            <h1>Create Operation</h1>
          </div>

          <div className="text-muted-foreground">
            <p>Fill the form below to create a new operation for a vehicle.</p>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="outline">
              <PlusIcon />
              Add
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuGroup>
              {MENU_ITEMS.map((i) => (
                <DropdownMenuItem key={i.label} onSelect={i.onSelect}>
                  {<i.icon />}
                  {i.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      <section className="mt-10">
        <form id="form-create" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="gap-10">
            <FieldSet>
              <FieldLegend>General</FieldLegend>
              <FieldGroup>
                <Controller
                  name="description"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                      <Textarea
                        {...field}
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                        placeholder="Add a more detailed description..."
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>
            </FieldSet>

            <FieldSeparator />

            {hasVehicle || hasOdometer ? (
              <FieldSet>
                <FieldLegend>Vehicle Information</FieldLegend>
                <FieldDescription>
                  Fill the information about the vehicle related to this
                  operation and (optionally) its odometer reading value.
                </FieldDescription>

                <FieldGroup>
                  {hasVehicle ? (
                    <Controller
                      name="vehicleId"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field
                          data-invalid={fieldState.invalid}
                          className="gap-4"
                        >
                          <div className="flex justify-between">
                            <FieldLabel htmlFor={field.name}>
                              Vehicle
                            </FieldLabel>
                            <Button
                              type="button"
                              variant="secondary"
                              size="sm"
                              onClick={() => {
                                form.setValue("vehicleId", undefined);
                              }}
                            >
                              Delete
                            </Button>
                          </div>

                          {vehicleId ? (
                            vehicle.isPending ? (
                              <Item variant="outline">
                                <ItemContent>
                                  <Skeleton className="h-5 w-1/3" />
                                  <Skeleton className="h-5 w-3/4" />
                                </ItemContent>
                                <ItemActions>
                                  <Skeleton className="h-8 w-16" />
                                  <Skeleton className="h-8 w-16" />
                                </ItemActions>
                              </Item>
                            ) : vehicle.isError ? (
                              <Item variant="outline">
                                <ItemContent>
                                  <ItemTitle>Error loading vehicle</ItemTitle>
                                  <ItemDescription>
                                    Failed to load vehicle details. Please try
                                    again later.
                                  </ItemDescription>
                                </ItemContent>
                                <ItemActions>
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                      setRowSelection({});
                                    }}
                                  >
                                    Cancel
                                  </Button>
                                </ItemActions>
                              </Item>
                            ) : (
                              <Item variant="outline">
                                <ItemContent>
                                  <ItemTitle>{vehicle.data.fullName}</ItemTitle>
                                  <ItemDescription>
                                    {vehicle.data.nickname || "N/A"} |{" "}
                                    {vehicle.data.licensePlate}
                                  </ItemDescription>
                                </ItemContent>
                                <ItemActions>
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => alert("#TODO: add drawer")}
                                  >
                                    View
                                  </Button>
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                      setRowSelection({});
                                    }}
                                  >
                                    Cancel
                                  </Button>
                                </ItemActions>
                              </Item>
                            )
                          ) : (
                            <Item variant="outline">
                              <ItemContent>
                                <ItemTitle>No vehicle selected</ItemTitle>
                                <ItemDescription>
                                  Start by selecting a vehicle from the list
                                  below.
                                </ItemDescription>
                              </ItemContent>
                            </Item>
                          )}

                          <div className="flex justify-between">
                            <Input
                              placeholder="Search #TODO"
                              className="max-w-2xs"
                            />
                          </div>

                          {vehicles.isPending ? (
                            "Loading..."
                          ) : vehicles.isError ? (
                            "Error"
                          ) : (
                            <DataTable
                              columns={columns}
                              data={vehicles.data.data}
                              getRowId={(row) => row.id}
                              manualPagination
                              enableMultiRowSelection={false}
                              state={{
                                rowSelection,
                              }}
                              onRowSelectionChange={(updater) => {
                                const next =
                                  typeof updater === "function"
                                    ? updater(rowSelection)
                                    : updater;
                                setRowSelection(next);

                                field.onChange(Object.keys(next)[0]);
                              }}
                            />
                          )}
                        </Field>
                      )}
                    />
                  ) : null}

                  {hasOdometer ? (
                    <Controller
                      name="odometer"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <div className="flex justify-between">
                            <FieldLabel htmlFor={field.name}>
                              Odometer
                            </FieldLabel>
                            <Button
                              type="button"
                              variant="secondary"
                              size="sm"
                              onClick={() => {
                                form.setValue("odometer", undefined);
                              }}
                            >
                              Delete
                            </Button>
                          </div>
                          <FieldDescription>
                            Enter the current odometer reading for the vehicle.
                          </FieldDescription>
                          <Input
                            {...field}
                            id={field.name}
                            aria-invalid={fieldState.invalid}
                          />

                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />
                  ) : null}
                </FieldGroup>
              </FieldSet>
            ) : null}

            {fuel ? (
              <OperationEntry
                name="fuel"
                legend="Fuel"
                description="Add fuel entries for this operation."
                form={form}
                categories={categories.data.filter((c) => c.type === "fuel")}
              />
            ) : null}
            {service ? (
              <OperationEntry
                name="service"
                legend="Service"
                description="Add service entries for this operation."
                form={form}
                categories={categories.data.filter((c) => c.type === "service")}
              />
            ) : null}
            {expense ? (
              <OperationEntry
                name="expense"
                legend="Expense"
                description="Add expense entries for this operation."
                form={form}
                categories={categories.data.filter((c) => c.type === "expense")}
              />
            ) : null}
            {income ? (
              <OperationEntry
                name="income"
                legend="Income"
                description="Add income entries for this operation."
                form={form}
                categories={categories.data.filter((c) => c.type === "income")}
              />
            ) : null}

            <div className="flex justify-end gap-4">
              <Button
                variant="secondary"
                type="button"
                onClick={() => alert("#TODO")}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Creating..." : "Create"}
              </Button>
            </div>
          </FieldGroup>
        </form>
      </section>
    </main>
  );
}
