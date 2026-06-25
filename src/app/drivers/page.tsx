import { PlusIcon } from "lucide-react";
import { DriverForm } from "./driver-form";

export default function DriversPage() {
  return (
    <div className="flex flex-col w-full gap-2 p-4">
      <p className="flex gap-2 items-center text-2xl">
        <PlusIcon className="size-6 border-solid border-border border-2 rounded-md" />
        Adicionar Motorista
      </p>
      <p className="text-muted-foreground text-sm">
        Formulário de registro dos motoristas.
      </p>
      <DriverForm className="flex w-full" />
    </div>
  );
}
