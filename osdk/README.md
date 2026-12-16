<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-air-dcs — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-air-dcs-v1`
- **Display Name**: Air DCS Departure Control Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `airDcsDepartureControlToRepositoryAnchor` -> `gov.RepositoryAnchor`, `airDcsDepartureControlToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CheckInRecord` (PK: `entityId`) — A passenger check-in event at the departure control counter or kiosk.
- `BoardingPass` (PK: `entityId`) — An issued boarding pass linked to a passenger check-in event.
- `BaggageItem` (PK: `entityId`) — A single piece of checked or cabin baggage tracked through acceptance and reconciliation.
- `LoadSheet` (PK: `entityId`) — A computed weight-and-balance load sheet for a specific flight departure.
- `ApisTransmission` (PK: `entityId`) — An advance passenger information system transmission record for a flight manifest.
- `TurnaroundEvent` (PK: `entityId`) — A ground turnaround phase event tracking aircraft servicing between arrivals and departures.
