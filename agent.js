// =====================================
// 1. DATA SOURCES
// =====================================

const customers = {
  1: "John",
  2: "Sarah",
  3: "David"
};

const products = {
  201: "Iphone",
  202: "MacBook",
  303: "AirPods"
};


// =====================================
// 2. TOOL DEFINITIONS
// =====================================

function getCustomerName(customerId) {
  return customers[customerId] ?? "Customer not found";
}

function getProductName(ProductId) {
  return products[productId] ?? "Product not found";
}


// =====================================
// 3. TOOL REGISTRY
// =====================================

const tools = {
  getCustomerName,
  getProductName
};


// =====================================
// 4. GOVERNANCE
// =====================================

const allowedTools = [
  "getCustomerName",
  "getProductName"
];

function isAllowed(toolName) {
  return allowedTools.includes(toolName);
}


// =====================================
// 5. AUDIT LOGGING
// =====================================

function logOperation(toolName, id, status) {

  const timestamp = new Date().toISOString();

  console.log({
    timestamp,
    toolName,
    id,
    status
  });

}


// =====================================
// 6. AGENT EXECUTION HARNESS
// =====================================

function runAgent(toolName, id) {

  // Check permissions
  if (!isAllowed(toolName)) {
    logOperation(toolName, id, "DENIED");
    return "Permission denied";
  }

  // Validate input
  if (!Number.isSafeInteger(id) || id <= 0) {
    logOperation(toolName, id, "INVALID_INPUT");
    return "Invalid ID";
  }

  // Check tool registration
  if (!Object.hasOwn(tools, toolName)) {
    logOperation(toolName, id, "UNAVAILABLE");
    return "Tool unavailable";
  }

  try {

    const tool = tools[toolName];

    const result = tool(id);

    logOperation(toolName, id, "EXECUTED");

    return result;

  } catch (error) {

    logOperation(toolName, id, "FAILED");

    return "Tool execution failed";

  }
}


// =====================================
// 7. TEST CASES
// =====================================

console.log(runAgent("getCustomerName", 1));

console.log(runAgent("getCustomerName", 2));

console.log(runAgent("getProductName", 201));

console.log(runAgent("getProductName", 202));

console.log(runAgent("getProductName", 303));

console.log(runAgent("getProductName", 999));

console.log(runAgent("deleteCustomer", 1));

console.log(runAgent("getCustomerName", 999));

console.log(runAgent("getCustomerName", -1));