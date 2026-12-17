const phaseSpecs = [
["Foundations & research",14,"Understand classical and quantum cryptography, and explain the migration problem.","Research notebook, working Python crypto examples, small quantum simulation, threat model and professor-approved scope.","Do not implement cryptographic algorithms from scratch for real use; quantum simulations are educational.","NIST PQC","IBM Quantum","Python"],
["Environment & architecture",7,"Create a reproducible, lightweight development environment and architecture.","Git repository, documented environment, health endpoint, schema and lab fixtures.","Keep the lab isolated; use pinned dependencies and record versions.","Python","Git","FastAPI","Docker"],
["Cryptographic discovery",14,"Find cryptographic assets in authorized source code, dependencies, configurations and TLS evidence.","Scanner CLI and API, evidence records, fixtures and accuracy report.","Only scan owned/authorized targets; collect metadata, not keys or secrets.","Python cryptography","OpenSSL","Semgrep"],
["CBOM generator",7,"Normalize discoveries and export a standards-aware cryptographic inventory.","CycloneDX-compatible CBOM export and schema validation tests.","Validate against the chosen schema version; never store private keys.","CycloneDX","PostgreSQL"],
["Quantum risk assessment",7,"Prioritize migration by purpose, exposure, data lifetime and asset impact.","Documented, explainable 0–100 heuristic and test report.","Scores are project-defined heuristics, not official NIST ratings or predictions.","NIST PQC","NCCoE"],
["PQC recommendations",7,"Map discovered assets to appropriate replacement options and compatibility checks.","Deterministic recommendation API with rationale and a migration plan.","KEMs establish shared secrets; signatures authenticate. Don't suggest them interchangeably.","NIST PQC","NCCoE"],
["PQC implementation",14,"Exercise standardized KEMs and signatures using maintained libraries in a local lab.","ML-KEM, ML-DSA and SLH-DSA correctness tests, error cases and version manifest.","Use established libraries, test data only, and explicitly distinguish experimental tooling from production deployments.","NIST PQC","Open Quantum Safe","OpenSSL"],
["Migration & hybrid TLS",14,"Demonstrate reversible key-establishment migration in a controlled client/server lab.","Classical vs hybrid handshake evidence, compatibility matrix, rollback and migration report.","Hybrid key establishment does not automatically make certificate authentication quantum-resistant.","OpenSSL","Open Quantum Safe","NCCoE"],
["Benchmarks & dashboard",14,"Measure crypto performance fairly and expose results in a working dashboard.","Raw benchmark data, visualizations, linked UI views and exportable results.","Report hardware, library versions, sample counts and uncertainty; do not overgeneralize lab results.","React","FastAPI","Python"],
["Integration & delivery",14,"Integrate, test, document and demonstrate the enterprise-oriented prototype.","Reproducible deployment, test report, README, research report, presentation and demo.","Controlled prototype only; not a certified or production-ready migration product.","Git","Docker","FastAPI"]
];
const rawDays = [
`Binary, bytes & Python review|Review binary numbers, hexadecimal and bit operations; practice Python functions.|Convert binary, hex and byte strings; write a small converter with tests.|Save a foundations notebook and commit the first exercises.
Probability & measurement|Study sample spaces, independent events and conditional probability.|Solve ten probability problems and simulate repeated coin flips in Python.|Explain measured frequency vs expected probability.
Vectors & matrices|Review vector addition, dot products and matrix multiplication.|Use NumPy to multiply matrices and normalize a two-component vector.|Document worked examples and test results.
Complex numbers & amplitudes|Learn complex numbers, magnitude and squared magnitude.|Calculate simple normalized qubit amplitudes in Python.|Write an explanation of why probabilities sum to one.
Classical cryptography overview|Distinguish confidentiality, integrity, authenticity and key establishment.|Use Python cryptography to run a local symmetric encryption example with test data.|Create a table of primitives and security goals.
Hashing & symmetric security|Compare AES modes, SHA-256, HMAC and authenticated encryption.|Hash sample messages and demonstrate detectability of a changed message.|Record safe API choices, nonce requirements and limitations.
Public-key fundamentals|Review RSA, ECDH and ECDSA at a conceptual level.|Generate disposable key pairs with a maintained library and sign/verify a message.|Summarize the distinction between signatures and key exchange.
Qubits & gates|Study X, H, Z and CNOT gates and basis measurement.|Build simple one-qubit circuits using Qiskit locally.|Capture circuit diagrams and shot distributions.
Superposition & entanglement|Learn the Bell-state concept and measurement correlations.|Create and simulate a Bell circuit; compare measurement distributions.|Explain the result without claiming a real quantum attack.
Shor & Grover overview|Study which mathematical problems Shor and Grover affect.|Create a comparison table for RSA, ECC, AES and hashes with quantum caveats.|Write a one-page explanation of why PQC matters.
TLS & X.509|Review TLS 1.3 handshake, certificates, negotiated groups and signatures.|Inspect a disposable local certificate and diagram a handshake.|Record key metadata vs certificate signature distinctions.
NIST post-quantum standards|Read FIPS 203, 204 and 205 summaries.|Map ML-KEM, ML-DSA and SLH-DSA to security purposes and study parameter sets.|Create a cited standards reference table.
Migration & threat model|Study harvest-now-decrypt-later and cryptographic agility.|Define assets, trust boundaries, sensitive data lifetime and lab-only scope.|Draft research questions and acceptance criteria.
Phase review & design approval|Review all foundation notes and resolve concept gaps.|Present a five-minute explanation and discuss scope with professor.|Finalize problem statement, references, risks and MVP boundaries.`,
`Laptop readiness & Linux|Inspect RAM, CPU, free disk and virtualization support.|Set up WSL2/Ubuntu or a lightweight existing Linux VM; verify terminal access.|Record hardware, OS and environment choice.
Python project environment|Review virtual environments, requirements and packaging.|Install Python tooling; create a virtual environment, pytest and lint configuration.|Run a smoke test and save reproducible setup steps.
Git & repository layout|Plan branches, commits, modules and secret exclusions.|Initialize repository with src, tests, fixtures, docs and .gitignore.|Commit a README plus project structure.
Architecture & data flow|Define boundaries for discovery, inventory, scoring, recommendation and lab.|Draw data flow and trust boundaries; define API contracts.|Review architecture with professor and log decisions.
FastAPI skeleton|Learn routes, schemas and validation.|Build health and version endpoints with automated tests.|Confirm API documentation loads locally.
Database & lab fixtures|Design asset and scan tables; plan SQLite start and PostgreSQL option.|Create initial schema and synthetic apps/configs with known algorithms.|Save migration scripts and expected fixture inventory.
Environment verification|Review version pinning, configuration and dependency isolation.|Run end-to-end smoke tests; add optional Docker Compose for lab services.|Record setup checklist completion and phase acceptance.`,
`Discovery requirements|Define algorithm families, purposes, evidence and detection confidence.|Create scanner input/output schemas with fixture ground truth.|Document allowed paths, network scope and privacy policy.
Source detection rules|Review Python AST and crypto library API patterns.|Detect explicit imports and calls in known Python fixtures.|Write positive and negative detection tests.
AST evidence extraction|Study aliases, calls, constants and file locations.|Capture source line, library, algorithm and confidence.|Add tests for alias imports and unknown parameters.
String and configuration scanning|Study structured config files and safe pattern matching.|Parse JSON/YAML/text configuration without executing code.|Document findings and false-positive limitations.
Dependency detection|Distinguish package presence from demonstrated use.|Parse requirements and lock-file fixtures; identify crypto-related dependencies.|Mark potential use separately from confirmed use.
Certificate metadata|Study subject, issuer, validity and public-key types.|Parse synthetic PEM/DER X.509 certificates with a maintained library.|Return metadata and test malformed certificate handling.
Certificate algorithm tests|Distinguish public-key algorithm from certificate signature.|Test RSA and ECC fixtures; extract key size when available.|Record expected vs actual results.
Local TLS baseline|Study protocol and negotiated key exchange evidence.|Run a local test TLS service and capture handshake metadata with OpenSSL.|Document certificate and negotiated-group fields separately.
TLS discovery wrapper|Design allowlisted targets, hostname validation and timeout handling.|Implement scanner for the controlled local fixture with bounded timeouts.|Test success and connection failure; never probe arbitrary hosts.
Unified scanner interface|Plan a common normalized evidence model.|Combine source, dependency, config and certificate adapters into one CLI.|Produce structured JSON output from the lab.
Deduplication & provenance|Study stable asset identifiers and evidence merging.|Implement deduplication without dropping distinct usages.|Test repeated scans and conflicting evidence.
Discovery API|Plan asynchronous job states and bounded workload.|Add local scan endpoint, validation and result retrieval.|Test invalid input, size limits and response schemas.
Accuracy evaluation|Define precision, recall and unknown cases using curated fixtures.|Compare scanner results against a manually labeled inventory.|Record metrics, misses and false positives honestly.
Discovery review|Review supported file types and known limitations.|Run a repeatable scan of the full test corpus and fix regressions.|Tag the discovery milestone and demonstrate evidence to professor.`,
`CBOM concepts|Read CycloneDX cryptographic asset guidance and choose schema version.|Map scanner evidence to the supported cryptographic components and properties.|Write a field-mapping table with citations.
Inventory data model|Define unique IDs, purpose, location, algorithm and evidence fields.|Implement validated asset models including unknown values.|Test missing and malformed fields.
Persistence & retrieval|Review database transactions and scan relationships.|Store normalized assets and maintain scan history.|Verify repeated scans produce consistent IDs.
CBOM serialization|Review the selected CycloneDX JSON schema and examples.|Generate a CBOM from normalized test assets.|Validate a sample export against the selected schema.
Relationships & provenance|Study relationships between software and cryptographic assets.|Link components to evidence without exposing secrets.|Test multi-location assets and unknown metadata.
Export APIs|Design inventory filters and download behavior.|Implement JSON export and CBOM validation endpoint.|Test filters, schema validation and empty results.
CBOM review|Compare exported inventory with fixture ground truth.|Run end-to-end discovery-to-CBOM and fix mapping issues.|Save sample CBOM, schema/version details and review notes.`,
`Risk criteria|Review quantum threats, crypto purpose and data confidentiality lifetime.|Define categories for vulnerable, reduced margin, PQC and unknown.|Document rationale with standards references.
Scoring design|Choose explicit factors for exposure, sensitivity, criticality and lifetime.|Draft a transparent weighted rubric with a bounded 0–100 result.|Review assumptions with professor; label as heuristic.
Risk rule implementation|Map discovered algorithm/purpose and context to baseline risk.|Implement deterministic scoring with factor explanations.|Test RSA, ECDSA, ECDH, AES and unknown cases.
Asset context input|Plan user-supplied retention and criticality fields.|Add validated context editing and risk recalculation.|Verify missing context is flagged rather than invented.
HNDL prioritization|Review why long-lived confidential data can require earlier action.|Create synthetic short- and long-retention scenarios; compare scores.|Explain why confidentiality and signatures differ.
Risk tests & calibration|Review edge cases, conflicting evidence and sensitivity to weights.|Run boundary, monotonicity and missing-data tests.|Record rubric version and limitations.
Risk module review|Verify prioritization is traceable and reproducible.|Run discovery, CBOM and scorer on the fixture set.|Export a sample risk register and review with professor.`,
`Migration mapping|Review KEM vs signature roles and symmetric primitives.|Build a mapping from key establishment to ML-KEM and signing to ML-DSA/SLH-DSA options.|Record alternatives and cases needing expert review.
Compatibility requirements|Review dependent libraries, protocols and endpoints.|Define compatibility checklist for each recommendation.|Record version constraints and unsupported paths.
Recommendation engine|Design rules with reason, confidence and prerequisites.|Generate use-case-specific recommendations without changing systems.|Test unsupported and ambiguous assets.
Hybrid & algorithm agility|Review hybrid key exchange and cryptographic agility.|Add migration stages, test gates and rollback guidance to recommendations.|Separate key establishment from certificate authentication.
Migration plan generation|Define owner, priority, prerequisites and verification fields.|Generate ordered migration proposals from the risk register.|Test priorities and manual review flags.
Recommendation API|Design endpoints and report serializers.|Implement recommendations and plan export in the backend.|Write integration tests for risk-to-recommendation workflow.
Phase review|Check recommendation quality and compare against references.|Evaluate three sample assets and explain tradeoffs to professor.|Freeze mapping version and record review feedback.`,
`PQC library selection|Compare supported OpenSSL and OQS interfaces and their limitations.|Pin a compatible library environment; inspect available KEM and signature algorithms.|Record exact versions, parameters, API and experimental warnings.
ML-KEM concepts|Review encapsulation, decapsulation and shared-secret properties.|Create test-only key encapsulation flow using a maintained library.|Document inputs, outputs and parameter set.
ML-KEM correctness|Review secret handling and expected output sizes.|Test encapsulation/decapsulation equality over repeated trials.|Save automated tests; do not print secrets.
ML-KEM negative cases|Study failure behavior and implicit rejection at a high level.|Test invalid lengths and altered test ciphertexts using documented APIs.|Record behavior without assuming all invalid data raises errors.
ML-KEM application demo|Review key establishment versus authenticated encryption.|Use a standard KDF and AEAD API for a toy local exchange with test data.|Add threat-model limits; avoid claiming authentication.
ML-DSA concepts|Review digital signature key generation, signing and verification.|Run library-supported ML-DSA operations for a fixture message.|Record parameter set and key/signature sizes.
ML-DSA tests|Study authenticity and changed-message behavior.|Test valid signature, wrong key and altered message verification.|Save automated test outputs.
SLH-DSA concepts|Review stateless hash-based signature approach.|Run SLH-DSA signing and verification with a supported parameter set.|Record parameter choice and distinguish tradeoffs.
SLH-DSA tests|Study signature size and computational tradeoffs.|Test valid/invalid signatures and record results.|Document failures and resource considerations.
Consistent crypto wrapper|Design unified KEM and separate signature interfaces.|Build wrappers for selected implementations with explicit algorithm IDs.|Add type validation and no secret logging.
Test vector review|Review official/library-provided known-answer testing approach.|Run available vetted vectors or library self-tests; record scope of verification.|Do not claim certification from passing functional tests.
Key handling & errors|Review ephemeral key lifetime and input validation.|Add safe error responses and verify no secret metadata is persisted.|Run malformed input and logging checks.
Integrate crypto demonstrations|Plan small local lab endpoints and resource limits.|Expose only synthetic test operations and results for the dashboard.|Write integration tests across KEM and signatures.
PQC implementation review|Review successful tests, failures and reproducibility.|Re-run all operations from clean environment and demonstrate to professor.|Tag release and write library limitations in README.`,
`TLS lab scope|Review TLS key agreement, signatures, authentication and limitations.|Define isolated localhost client/server topology with disposable keys.|Write lab acceptance plan and rollback procedure.
Version compatibility|Read OpenSSL documentation for installed version and supported groups.|Verify supported TLS 1.3 groups and choose a tested classical/hybrid pair.|Record version evidence; do not assume every build supports PQC.
Classical baseline setup|Review certificate trust and hostname verification.|Configure a local TLS server with a disposable trusted lab certificate.|Verify baseline connection with hostname and trust checks.
Baseline evidence|Review negotiated TLS version, group and certificate fields.|Capture sanitized local handshake evidence and record latency setup.|Save configuration snapshot and expected output.
Hybrid setup|Study documented supported hybrid group configuration.|Configure the local client and server to negotiate that supported group.|Save incremental configuration and document certificate limitations.
Hybrid handshake validation|Compare handshake evidence to baseline.|Verify client/server negotiate intended hybrid key establishment.|Record actual group and errors, not just configuration intent.
Compatibility matrix|Review supported clients and group ordering.|Run combinations of local classical/hybrid configurations.|Record success, negotiation, failure and fallback with rationale.
Migration plan execution|Review before/after evidence and approval requirements.|Execute a documented migration only within the disposable lab.|Log changes, checks and affected assets.
Post-migration scan|Review how scanner represents hybrid groups and certificates.|Re-scan migrated lab; compare risk and recommendations.|Document residual classical signature exposure.
Rollback testing|Review saved configuration and failure checks.|Restore classical baseline and verify trust/handshake behavior.|Record rollback steps and demonstrate reproducibility.
Controlled failure tests|Plan negative cases for unsupported groups and untrusted certificates.|Run local negative tests and ensure unsafe fallback is not silent.|Document observed failure reasons.
Migration automation wrapper|Define bounded local operations and explicit confirmation.|Create reproducible lab scripts for baseline, migration and rollback.|Test safe defaults and cleanup.
Migration evidence report|Compare key-establishment change and remaining risks.|Collect sanitized logs, configuration diffs and compatibility matrix.|Write lab results with clear limitations.
Phase review|Demonstrate baseline, hybrid negotiation and rollback to professor.|Re-run from clean lab and address failed cases.|Tag migration milestone with recorded versions.`,
`Benchmark design|Choose meaningful separate KEM, signature and TLS measurements.|Define warm-up, sample counts, hardware and repeatable conditions.|Record methodology before collecting results.
Classical benchmark|Review timing methods and comparison suitability.|Benchmark classical key agreement and signatures with maintained APIs.|Save raw data, repetitions and configuration.
ML-KEM benchmark|Review key generation, encapsulation and decapsulation metrics.|Collect timings and public-key/ciphertext sizes for chosen parameters.|Save raw observations and errors.
Signature benchmarks|Compare sign/verify operations and sizes for ML-DSA and SLH-DSA.|Run repeatable samples for the selected parameter sets.|Save raw timings and memory/resource observations.
TLS benchmark|Review handshake latency and measurement controls.|Compare baseline and hybrid local handshakes under identical conditions.|Record sample count, median and variability.
Results analysis|Review median, percentile and noisy measurements.|Compute summary statistics and charts from recorded raw data.|Write conclusions and limitations without inventing measurements.
Dashboard layout & React setup|Plan user workflow, navigation and accessibility.|Create responsive UI shell and connect health endpoint.|Save screenshots and verify basic API access.
Discovery UI|Review scan consent and status handling.|Implement authorized fixture scan form, progress and evidence results.|Test empty, error and success states.
Inventory UI|Plan inventory filtering and detail visibility.|Build searchable asset list and CBOM download.|Verify filters and export against backend records.
Risk & recommendations UI|Plan explanatory risk labels and migration rationale.|Build risk details and recommendations linked to assets.|Verify recalculation and missing-context states.
Migration lab UI|Review confirmation and local lab safety.|Add controlled baseline, hybrid and rollback workflow views.|Display real evidence and error status.
Benchmark UI|Design comparable charts with units and clear operation labels.|Connect raw/summary metrics from backend and render comparisons.|Check chart accuracy against saved data.
Reporting & audit views|Plan sanitized exports and activity traceability.|Build report downloads and local audit trail without secret contents.|Test export and log behavior.
Dashboard review|Run a complete user workflow on desktop and mobile.|Fix navigation, data sync, error feedback and accessibility issues.|Share milestone demo and collect feedback.`,
`Integration planning|Map module interfaces, dependencies and acceptance criteria.|Define integration suite covering discovery through migration report.|Create test matrix and assign unresolved issues.
End-to-end tests|Review test fixtures and reproducibility.|Run scan, CBOM, risk, recommendation and lab workflow tests.|Record failures with evidence.
API security review|Review authentication, authorization and input validation.|Protect sensitive lab actions and enforce target/file allowlists.|Test invalid and unauthorized requests.
Data protection|Review sensitive metadata, secret exclusions and retention.|Remove secret logging; verify exports contain only approved fields.|Document local lab data handling and privacy rules.
Scanner regression|Review false-positive/false-negative examples.|Expand fixture corpus and compare against expected results.|Report accuracy and known unsupported cases.
Crypto & lab regression|Review correctness tests and migration acceptance gates.|Re-run KEM, signatures, handshake, negative tests and rollback.|Archive sanitized test output.
Performance & resource review|Review CPU, RAM and timing constraints on the laptop.|Run tests in stages and tune workload limits; compare repeat runs.|Document reproducible system configuration.
Deployment packaging|Review container/network separation and persistent storage.|Create lightweight installation/run scripts and optional Compose files.|Verify dependency versions and clean setup.
Clean-machine verification|Follow setup instructions from a fresh environment or clean directory.|Run smoke tests and the demo workflow from scratch.|Update README with actual troubleshooting steps.
Research report|Structure abstract, problem, methodology, results and limitations.|Write report using measured data and cited standards.|Review claims against evidence and remove unsupported conclusions.
Architecture & user guide|Review components and interfaces.|Produce final architecture/data-flow diagrams and user instructions.|Include screenshots, migration limits and risk rubric.
Presentation & demo|Plan a concise professor/recruiter presentation.|Record or rehearse discovery-to-migration demo with before/after evidence.|Prepare questions, answers and backup demo materials.
Final quality review|Review acceptance matrix and professor feedback.|Resolve critical defects; record known limitations and future work.|Prepare versioned release and final portfolio summary.
Project delivery|Review complete checklist and publication hygiene.|Deliver source, setup, tests, research report and demo; verify links.|Tag final release, record reflection and next steps.`
];
const phases = phaseSpecs.map((p,i)=>({id:i+1,title:p[0],count:p[1],goal:p[2],deliverable:p[3],caution:p[4],resources:p.slice(5),start:phaseSpecs.slice(0,i).reduce((s,x)=>s+x[1],0)+1}));
const days=rawDays.flatMap((block,i)=>block.split('\n').map((line,j)=>{const [title,...tasks]=line.split('|');return {id:phases[i].start+j,phase:i+1,title,tasks}}));
const resources={
"NIST PQC":["https://csrc.nist.gov/projects/post-quantum-cryptography","Standards and migration background"],
"IBM Quantum":["https://learning.quantum.ibm.com/","Quantum computing lessons"],
"Python":["https://docs.python.org/3/tutorial/","Python tutorial"],
"Git":["https://git-scm.com/doc","Version control"],
"FastAPI":["https://fastapi.tiangolo.com/tutorial/","Backend API tutorial"],
"Docker":["https://docs.docker.com/","Container setup"],
"Python cryptography":["https://cryptography.io/en/latest/","Maintained classical crypto APIs"],
"OpenSSL":["https://docs.openssl.org/","TLS and supported crypto APIs"],
"Semgrep":["https://semgrep.dev/docs/","Static analysis rules"],
"CycloneDX":["https://cyclonedx.org/capabilities/cbom/","CBOM specification overview"],
"PostgreSQL":["https://www.postgresql.org/docs/","Database documentation"],
"NCCoE":["https://www.nccoe.nist.gov/applied-cryptography/migration-to-pqc","Migration and crypto agility"],
"Open Quantum Safe":["https://openquantumsafe.org/","PQC research libraries"],
"React":["https://react.dev/learn","Frontend development"],
"WSL":["https://learn.microsoft.com/windows/wsl/install","Windows Linux setup"],
"Qiskit":["https://quantum.cloud.ibm.com/docs/en/guides","Quantum SDK documentation"]
};
const prerequisites=[
["Hardware & operating system","CPU","64-bit x86-64 / ARM64, preferably 4+ logical cores. Check Windows Task Manager. Your existing Dell is likely usable; confirm specs.","Minimum",""],
["Hardware & operating system","RAM","8 GB workable for one lightweight lab workload at a time; 16 GB recommended. Avoid a large VM, Wazuh and multiple containers running together.","8 GB minimum",""],
["Hardware & operating system","Storage","Reserve approximately 30–50 GB free SSD space for dependencies, fixtures, containers and build caches. More if retaining VM images.","50 GB recommended",""],
["Hardware & operating system","OS / virtualization","Windows 11 with WSL2 Ubuntu (recommended for your laptop), native Ubuntu, or lightweight Ubuntu VM. Enable virtualization if needed.","Required","WSL"],
["Hardware & operating system","Internet and GPU","Internet for dependencies and documentation. No GPU or physical quantum computer required; small circuits run in a CPU simulator.","Required internet",""],
["Developer tools","Python & virtual environment","Choose a supported Python 3 version compatible with pinned packages; create venv; verify python --version, pip --version.","Required","Python"],
["Developer tools","Git & editor","Git, GitHub account/repository and VS Code (or preferred editor). Verify git --version; configure username and email.","Required","Git"],
["Developer tools","Build toolchain","C compiler, CMake, Ninja or Make, pkg-config and development headers as needed by chosen libraries. Record versions.","Phase 7","Open Quantum Safe"],
["Developer tools","Node.js & npm","Use a supported Node.js LTS release compatible with the chosen React toolchain. Verify node -v and npm -v.","Phase 9","React"],
["Developer tools","Docker / Compose","Optional initially; later useful for reproducible lab. On 8 GB, prefer native WSL services or start one container at a time.","Recommended","Docker"],
["Backend & analysis","Crypto, scanning & testing","Install cryptography, pytest, pydantic, PyYAML and an optional Semgrep CLI in controlled environments. Use AST for initial scanner.","Phases 2–3","Python cryptography"],
["Backend & analysis","API and database","FastAPI, Uvicorn, SQLite initially; PostgreSQL optional for a richer deployment. Keep credentials in local environment variables.","Phase 2","FastAPI"],
["Backend & analysis","CBOM validation","Use selected CycloneDX JSON schema, a validator and stable asset identifiers. Verify chosen schema supports crypto assets.","Phase 4","CycloneDX"],
["Quantum & migration lab","Quantum simulator","Qiskit and a compatible local simulator for introductory circuits; cloud IBM Quantum account optional.","Phase 1","Qiskit"],
["Quantum & migration lab","PQC libraries","Use a verified maintained OpenSSL build with required algorithms / hybrid groups; liboqs and bindings are optional research tooling. Check actual supported versions.","Phases 7–8","OpenSSL"],
["Quantum & migration lab","Local test environment","Disposable localhost client/server, synthetic certificates, source fixtures with known algorithms and test-only messages. No production key material.","Required","NCCoE"],
["Knowledge prerequisites","Programming & Linux","Basic Python functions, exceptions, JSON, tests, CLI, files, Git and HTTP. Learn through Phase 1 and 2.","Learn as you build","Python"],
["Knowledge prerequisites","Math & crypto fundamentals","Binary, probability, vectors, matrices, complex numbers; security goals, AES, RSA, ECC, hashes and TLS. No advanced physics required to start.","Learn in Phase 1","IBM Quantum"]
];
