import { Button } from "@base-ui/react";
import { PlusIcon } from "lucide-react";
import { AddDriverDialog } from "@/components/add-driver-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DriverForm } from "./driver-form";

export default function DriversPage() {
  return (
    <div className="flex flex-col w-full gap-2 p-4">
      {/* <p className="flex gap-2 items-center text-2xl">
        <PlusIcon className="size-6 border-solid border-border border-2 rounded-md" />
        Adicionar Motorista
      </p>
      <p className="text-muted-foreground text-sm">
        Formulário de registro dos motoristas.
      </p> */}
      <AddDriverDialog />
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
            {Array.from({ length: 5 }).map((_, index) => (
              <TableRow key={index}>
                <TableCell>Beltrano</TableCell>
                <TableCell>12345678910</TableCell>
                <TableCell>(99) 90000-0000</TableCell>
                <TableCell>
                  <Button></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
