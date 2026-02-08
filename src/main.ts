import {type Antenna } from './types/antenna.type';
import { apiGetAntennas } from './api/antennas.api';
import DataTable from 'datatables.net-dt';
import { hideMarker, initMap, showMarker } from './map/map';

export let antennas : Antenna[] = [];


loadAntennasApi().catch((err: unknown) => {
  console.log("Error loading antennas:", err);
});

async function loadAntennasApi(): Promise<void> {
  const remoteAntennas: Antenna[] = await apiGetAntennas();
  antennas.push(...remoteAntennas);

  refreshAntennasTable();
  initMap();
}


let AntennaTable = new DataTable("#myTable", {
  data: antennas,
  columns: [
    { title: "Name", data: "name" },
    { title: "Operator", data: "operator" },
    { title: "Type", data: "type" },
    { title: "Status", data: "status" },
    { title: "Neighborhood", data: "neighborhood" },
    {
      title: "Acciones",
      data: null,
      render: (antenna) => `
        <button class="show-location-btn" data-id="${antenna.id}">Show Location</button>
        <button class="hide-location-btn" data-id="${antenna.id}">Hide Location</button>
      `,
    },
  ],
});


function refreshAntennasTable(): void {
  // @ts-ignore
  AntennaTable.clear();
  // @ts-ignore
  AntennaTable.rows.add(antennas);
  // @ts-ignore
  AntennaTable.draw();
}



const tableElement = document.getElementById("myTable") as HTMLTableElement;

tableElement.addEventListener("click", (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  const id = target.getAttribute("data-id");

  if (!id) return;

  if (target.classList.contains("show-location-btn")) {
    showMarker(id);
  }
  if (target.classList.contains("hide-location-btn")) {
    hideMarker(id);
  }
});


   




