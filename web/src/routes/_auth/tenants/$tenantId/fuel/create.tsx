import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
  type PaginationState,
} from "@tanstack/react-table";
import { toast } from "sonner";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  TrashIcon,
} from "lucide-react";
import { categoriesQuery } from "@/features/category/queries";
import { vehiclesQuery } from "@/features/vehicle/queries";
import type { Vehicle } from "@/features/vehicle/types";
import { vehicleSelectionColumns } from "@/features/vehicle/components/columns";
import {
  Page,
  PageHeader,
  PageTitle,
  PageDescription,
  PageContent,
} from "@/components/page";
import { Button } from "@/ui/button";
import { Separator } from "@/ui/separator";
import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldError,
  FieldSet,
  FieldLegend,
  FieldDescription,
} from "@/ui/field";
import { Textarea } from "@/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/ui/table";
import { Label } from "@/ui/label";
import { Item, ItemActions, ItemContent, ItemTitle } from "@/ui/item";
import type { CreateOperation } from "@/features/operation/types";
import { Input } from "@/ui/input";
import { useCreateOperation } from "@/features/operation/queries";
import { createOperationSchema } from "@/features/operation/schemas";

export const Route = createFileRoute("/_auth/tenants/$tenantId/fuel/create")({
  component: RouteComponent,
});

const fallback: Vehicle[] = [];
function RouteComponent() {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const { tenantId } = Route.useParams();

  const form = useForm<CreateOperation>({
    resolver: zodResolver(createOperationSchema),
    defaultValues: {
      vehicleId: "",
      odometer: 0,
      description: "",
      items: [
        {
          categoryId: "",
          quantity: 0,
          price: 0,
          total: 0,
        },
      ],
    },
    mode: "onSubmit",
  });

  const items = useFieldArray({
    control: form.control,
    name: "items",
  });

  const vehicles = useQuery(
    vehiclesQuery(tenantId, {
      page: pagination.pageIndex + 1,
      limit: pagination.pageSize,
    }),
  );
  const categories = useSuspenseQuery(categoriesQuery(tenantId, "fuel"));

  const table = useReactTable({
    data: vehicles.isSuccess ? vehicles.data.data : fallback,
    columns: vehicleSelectionColumns,
    state: {
      pagination,
    },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableMultiRowSelection: false,
    getRowId: (row) => row.id,
    manualPagination: true,
    rowCount: vehicles.data?.meta.count,
    pageCount: vehicles.data?.meta.pages.total,
  });

  const selection = table.getState().rowSelection;
  const rows = Object.keys(selection);

  const vehicleId = rows.length > 0 ? rows[0] : "";

  const { mutate, isPending } = useCreateOperation();

  const onSubmit = (values: CreateOperation) => {
    mutate(
      { tenantId, values },
      {
        onSuccess: () => {
          toast.success("Fuel created successfully");

          // TODO:
          // switch (search.from) {
          //   case "operation":
          //     navigate({
          //       to: "/tenants/$tenantId/operation",
          //       params: { tenantId },
          //     });
          //     break;
          //   default:
          //     navigate({
          //       to: "/tenants/$tenantId/fuel/$fuelId",
          //       params: {
          //         tenantId,
          //         fuelId: operation.id,
          //       },
          //     });
          // }
        },
        onError: () => {
          toast.error("Failed to create fuel");
        },
      },
    );
  };

  useEffect(() => {
    form.setValue("vehicleId", vehicleId);
  }, [vehicleId]);

  return (
    <Page className="mx-auto w-full max-w-xl">
      <PageHeader>
        <PageTitle>
          <h2>Create Fuel</h2>
        </PageTitle>
        <PageDescription>
          <p>
            Fill in the details below to create a new fuel entry for a vehicle.
          </p>
        </PageDescription>
      </PageHeader>

      <PageContent>
        <form
          id="form-create"
          className="mt-10 grid gap-10"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldSet>
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="col-span-2">
                  <FieldLabel htmlFor={field.name}>Notes</FieldLabel>
                  <Textarea
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Optional note (receipt number, station...)"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldSet>

          <Separator />

          <div className="space-y-8">
            <div>
              <h3 className="text-base/snug font-medium tracking-normal">
                Vehicle
              </h3>
              <p className="text-muted-foreground mt-1 text-sm/snug tracking-wide">
                Select the vehicle this fuel record belongs to. Just one vehicle
                can be selected.
              </p>
            </div>

            <FieldGroup>
              <div className="space-y-4">
                {vehicleId ? (
                  <Item variant="outline">
                    <ItemContent>
                      <ItemTitle>1 vehicle selected</ItemTitle>
                    </ItemContent>
                    <ItemActions>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          alert("#TODO: Implement the drawer to view vehicle!");
                        }}
                      >
                        View
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          table.resetRowSelection(true);
                        }}
                      >
                        Remove
                      </Button>
                    </ItemActions>
                  </Item>
                ) : null}
                <div className="overflow-hidden rounded-md border">
                  <Table>
                    <TableHeader>
                      {table.getHeaderGroups().map((group) => (
                        <TableRow key={group.id}>
                          {group.headers.map((header) => {
                            return (
                              <TableHead
                                key={header.id}
                                colSpan={header.colSpan}
                              >
                                {header.isPlaceholder
                                  ? null
                                  : flexRender(
                                      header.column.columnDef.header,
                                      header.getContext(),
                                    )}
                              </TableHead>
                            );
                          })}
                        </TableRow>
                      ))}
                    </TableHeader>
                    <TableBody>
                      {table.getRowModel().rows.map((row) => (
                        <TableRow
                          key={row.id}
                          data-state={row.getIsSelected() ? "selected" : null}
                          onClick={row.getToggleSelectedHandler()}
                        >
                          {row.getVisibleCells().map((cell) => (
                            <TableCell key={cell.id}>
                              {flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext(),
                              )}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex w-full justify-between gap-8">
                  <div className="flex items-center gap-2">
                    <Label
                      htmlFor="rows-per-page"
                      className="text-sm/snug font-medium"
                    >
                      Rows
                    </Label>
                    <Select
                      value={`${table.getState().pagination.pageSize}`}
                      onValueChange={(value) => {
                        table.setPageSize(Number(value));
                      }}
                    >
                      <SelectTrigger
                        id="rows-per-page"
                        size="sm"
                        className="tabular-nums"
                      >
                        <SelectValue
                          placeholder={table.getState().pagination.pageSize}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {[10, 20, 30, 40, 50].map((pageSize) => (
                          <SelectItem key={pageSize} value={`${pageSize}`}>
                            {pageSize}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex w-fit items-center justify-center text-sm/snug font-medium">
                    Page {table.getState().pagination.pageIndex + 1} of{" "}
                    {table.getPageCount()}
                  </div>
                  <div className="ml-auto flex items-center gap-2 lg:ml-0">
                    <Button
                      variant="outline"
                      className="hidden h-8 w-8 p-0 lg:flex"
                      onClick={() => table.setPageIndex(0)}
                      disabled={!table.getCanPreviousPage()}
                    >
                      <span className="sr-only">Go to first page</span>
                      <ChevronsLeftIcon />
                    </Button>
                    <Button
                      variant="outline"
                      className="size-8"
                      size="icon"
                      onClick={() => table.previousPage()}
                      disabled={!table.getCanPreviousPage()}
                    >
                      <span className="sr-only">Go to previous page</span>
                      <ChevronLeftIcon />
                    </Button>
                    <Button
                      variant="outline"
                      className="size-8"
                      size="icon"
                      onClick={() => table.nextPage()}
                      disabled={!table.getCanNextPage()}
                    >
                      <span className="sr-only">Go to next page</span>
                      <ChevronRightIcon />
                    </Button>
                    <Button
                      variant="outline"
                      className="hidden size-8 lg:flex"
                      size="icon"
                      onClick={() =>
                        table.setPageIndex(table.getPageCount() - 1)
                      }
                      disabled={!table.getCanNextPage()}
                    >
                      <span className="sr-only">Go to last page</span>
                      <ChevronsRightIcon />
                    </Button>
                  </div>
                </div>
              </div>

              <Controller
                name="vehicleId"
                control={form.control}
                render={({ fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </div>

          <Separator />

          <FieldSet>
            <FieldLegend>Odometer</FieldLegend>
            <FieldDescription>
              Enter the odometer reading for the selected vehicle at the time of
              this fuel refill. The reading will be used to calculate the fuel
              efficiency.
            </FieldDescription>

            <Controller
              name="odometer"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Reading</FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    type="number"
                    onChange={(e) => field.onChange(e.target.valueAsNumber)}
                    placeholder="e.g. 15342"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldSet>

          <Separator />

          <FieldSet className="gap-4">
            <FieldLegend variant="legend">Entries</FieldLegend>
            <FieldDescription>
              You can add multiple entries for a single operation.
            </FieldDescription>

            <FieldGroup className="gap-4">
              {items.fields.map((field, index) => (
                <Field key={field.id} className="border-l-8 pl-4">
                  <Field className="grid grid-cols-3 gap-4">
                    <Controller
                      name={`items.${index}.quantity`}
                      control={form.control}
                      render={({ field: _field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={_field.name}>
                            Quantity
                          </FieldLabel>
                          <Input
                            {..._field}
                            id={_field.name}
                            aria-invalid={fieldState.invalid}
                            type="number"
                            placeholder="L"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />
                    <Controller
                      name={`items.${index}.total`}
                      control={form.control}
                      render={({ field: _field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={_field.name}>Total</FieldLabel>
                          <Input
                            {..._field}
                            id={_field.name}
                            aria-invalid={fieldState.invalid}
                            type="number"
                            placeholder="$"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />
                    <Controller
                      name={`items.${index}.categoryId`}
                      control={form.control}
                      render={({ field: _field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={_field.name}>Fuel</FieldLabel>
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
                              {categories.data.map((c) => (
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
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  items.append({
                    categoryId: "",
                    quantity: 0,
                    price: 0,
                    total: 0,
                  });
                }}
              >
                Add new entry
              </Button>
            </FieldGroup>
          </FieldSet>

          <Separator />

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
        </form>
      </PageContent>
    </Page>
  );
}
