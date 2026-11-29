// Automated test suite for XPOOL Organization & Role Management System
import {
  validateReportingRelationship,
  isProtectedRole,
  getRoleDescendants,
} from './src/services/organizationService.js';
import {
  DEFAULT_ROLES,
  DEFAULT_DEPARTMENTS,
  DEFAULT_EMPLOYEES,
} from './src/config/constants.js';

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`✅ PASS: ${message}`);
    passed++;
  } else {
    console.error(`❌ FAIL: ${message}`);
    failed++;
  }
}

console.log('====================================================');
console.log('🧪 RUNNING XPOOL ORG HIERARCHY TEST SUITE');
console.log('====================================================');

// 1. Initial Data Integrity
assert(DEFAULT_DEPARTMENTS.length === 8, '8 Core departments initialized');
assert(DEFAULT_ROLES.length >= 33, 'All specified organizational roles present');
assert(DEFAULT_EMPLOYEES.length >= 17, 'Talent directory pre-populated with realistic employees');

// 2. Founder & Board Protection
const founderRole = DEFAULT_ROLES.find((r) => r.category === 'Founder');
const boardRole = DEFAULT_ROLES.find((r) => r.category === 'Board');
const ctoRole = DEFAULT_ROLES.find((r) => r.title.includes('CTO'));
const cooRole = DEFAULT_ROLES.find((r) => r.title.includes('COO'));
const frontendRole = DEFAULT_ROLES.find((r) => r.title.includes('Frontend Developer'));
const ceoRole = DEFAULT_ROLES.find((r) => r.title.includes('CEO'));

assert(isProtectedRole(founderRole) === true, 'Founder role is protected from deletion');
assert(isProtectedRole(boardRole) === true, 'Board of Directors is protected from deletion');
assert(isProtectedRole(ctoRole) === false, 'CTO is a regular executive position (deletable/reconfigurable)');

// 3. Circular Hierarchy Detection
// Self reporting: role cannot report to itself
const selfCheck = validateReportingRelationship(DEFAULT_ROLES, ctoRole.id, ctoRole.id);
assert(selfCheck.valid === false, 'Detects direct self-reporting cycle');

// Indirect cycle: CTO reports to COO, Technical Lead reports to CTO, Frontend Dev reports to Technical Lead.
// Attempting to make COO report to Frontend Dev must fail!
const indirectCheck = validateReportingRelationship(DEFAULT_ROLES, cooRole.id, frontendRole.id);
assert(indirectCheck.valid === false, 'Detects indirect circular loop (COO cannot report to Frontend Dev)');

// Valid reparenting: Frontend Dev moved to report directly to CTO
const validCheck = validateReportingRelationship(DEFAULT_ROLES, frontendRole.id, ctoRole.id);
assert(validCheck.valid === true, 'Allows valid reparenting within tree hierarchy');

// Top-level assignment: CEO reporting to null / Founder
const topLevelCheck = validateReportingRelationship(DEFAULT_ROLES, ceoRole.id, null);
assert(topLevelCheck.valid === true, 'Allows setting top-level position with null parent');

// 4. Descendants Traversal
const ctoDescendants = getRoleDescendants(DEFAULT_ROLES, ctoRole.id);
assert(ctoDescendants.length >= 6, `CTO subtree correctly traverses all engineering positions (found ${ctoDescendants.length})`);

// 5. Vacancy State Logic
const vacantRole = DEFAULT_ROLES.find((r) => r.is_vacant === true);
assert(Boolean(vacantRole), 'Default hierarchy includes visible vacant positions');
assert(vacantRole.employee_id === null, 'Vacant role has no assigned employee');

console.log('====================================================');
console.log(`Results: ${passed} Passed, ${failed} Failed`);
console.log('====================================================');

if (failed > 0) process.exit(1);
