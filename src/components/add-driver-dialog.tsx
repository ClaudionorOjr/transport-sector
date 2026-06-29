import { PlusIcon } from "lucide-react";
import { DriverForm } from "@/app/drivers/driver-form";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

export function AddDriverDialog() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="secondary" className="w-fit">
            <PlusIcon /> Add Motorista
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Adicionar Motorista</DialogTitle>
          <DialogDescription>
            Formulário de registro dos motoristas.
          </DialogDescription>
        </DialogHeader>
        <DriverForm className="flex w-full" />
      </DialogContent>
    </Dialog>
  );
}
