import { AddDriverDialog } from "@/components/add-driver-dialog";
import { DriversDataTable } from "@/components/drivers-data-table";
import type { Driver } from "./data-drivers";

import { drivers } from "./data-drivers";

// const drivers: Driver[] = [];

export default function DriversPage() {
  return (
    <div className="flex flex-col w-full gap-2 p-4">
      <span className="text-2xl">Motoristas</span>

      <AddDriverDialog />

      <DriversDataTable drivers={drivers} />
    </div>
  );
}
