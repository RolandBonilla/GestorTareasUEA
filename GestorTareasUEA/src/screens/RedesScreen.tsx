// Copia AppsMovilesScreen.tsx y renómbrala RedesScreen.tsx
// Cambia en el header: "Redes de Computadoras"
// Cambia mockTasks:
const mockTasksRedes = [
  { id: '6', title: 'Configuración VLANs Packet Tracer', priority: 'alta' as const, dueDate: '2026-04-09' },
  { id: '7', title: 'Análisis Wireshark Tráfico Red', priority: 'alta' as const, dueDate: '2026-04-11' },
  { id: '8', title: 'Simulación OSPF GNS3', priority: 'media' as const, dueDate: '2026-04-15' },
  { id: '9', title: 'Informe Seguridad Firewalls', priority: 'baja' as const, dueDate: '2026-04-18' },
];
// En useEffect y toggleTask usa 'Redes' en lugar de 'AppsMoviles'
