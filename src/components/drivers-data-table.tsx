import { EditIcon, EllipsisIcon, Trash2Icon } from "lucide-react";
import type { Driver } from "@/app/drivers/data-drivers";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

type DriversDataTableProps = {
  drivers: Driver[];
};

export function DriversDataTable({ drivers }: DriversDataTableProps) {
  return (
    <div className="rounded-md border-border border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Motorista</TableHead>
            <TableHead>CNH</TableHead>
            <TableHead>Telefone</TableHead>
            <TableHead>Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {drivers.length > 0 ? (
            drivers.map((driver) => (
              <TableRow key={driver.cnh}>
                <TableCell>{driver.fullname}</TableCell>
                <TableCell>{driver.cnh}</TableCell>
                <TableCell>{driver.phone}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button variant="outline" size="icon">
                          <EllipsisIcon />
                        </Button>
                      }
                    />
                    <DropdownMenuContent>
                      <DialogActionButton className="items-start">
                        <EditIcon />
                        Editar
                      </DialogActionButton>
                      <DialogActionButton
                        variant="destructive"
                        className="items-start"
                      >
                        <Trash2Icon /> Deletar
                      </DialogActionButton>
                      {/* <DropdownMenuItem
                        variant="destructive"
                        className="items-start"
                      >
                        <Trash2Icon />
                        Deletar
                      </DropdownMenuItem> */}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={4}
                className="text-center text-muted-foreground"
              >
                Nenhum resultado
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

function DialogActionButton({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuItem>) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <DropdownMenuItem className={className} {...props}>
            {children}
          </DropdownMenuItem>
        }
      />
      <DialogContent>
        <p>ABCDEF</p>
      </DialogContent>
    </Dialog>
  );
}
