CREATE DATABASE IF NOT EXISTS conges_db;
USE conges_db;

DROP TABLE IF EXISTS conges;

CREATE TABLE conges (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_code VARCHAR(50),
    date_debut DATE,
    date_fin DATE,
    motif VARCHAR(50),   -- plus long pour plus de flexibilité
    statut VARCHAR(20)
);

-- INSERT avec motif
INSERT INTO conges (employee_code, date_debut, date_fin, motif, statut) VALUES
('EMP001', '2026-02-01', '2026-02-05', 'Vacances', 'VALIDÉ'),
('EMP002', '2026-02-10', '2026-02-12', 'Maladie', 'EN_ATTENTE'),
('EMP003', '2026-02-15', '2026-02-20', 'Voyage', 'VALIDÉ'),
('EMP004', '2026-02-18', '2026-02-22', 'Personnel', 'REFUSÉ'),
('EMP005', '2026-02-25', '2026-02-28', 'Formation', 'VALIDÉ');