const handleNexusRequest = require('../index');

describe('Nexus Service Hub Logic Tests', () => {

  // Test 1: Root Path Status
  it('should return status 200 for the root GET request', () => {
    const response = handleNexusRequest('/', 'GET');
    expect(response.status).toBe(200);
  });

  // Test 2: Root Path Body 
  it('should return the operational string for the root GET request', () => {
    const response = handleNexusRequest('/', 'GET');
    expect(response.body).toBe("Nexus Service Hub is Operational");
  });

  // Test 3: Ping Path Status
  it('should return status 200 for the ping POST request', () => {
    const response = handleNexusRequest('/services/v1/ping', 'POST');
    expect(response.status).toBe(200);
  });

  // Test 4: Ping Path Body 
  it('should return the active status object for the ping POST request', () => {
    const response = handleNexusRequest('/services/v1/ping', 'POST');
    expect(response.body).toEqual({ status: "active" });
  });

  // Test 5: Upload Path Status 
  it('should return status 201 for the upload POST request', () => {
    const response = handleNexusRequest('/services/v1/upload', 'POST');
    expect(response.status).toBe(201);
  });

  // Test 6: Upload Path Body 
  it('should return the payload accepted object for the upload POST request', () => {
    const response = handleNexusRequest('/services/v1/upload', 'POST');
    expect(response.body).toEqual({ status: "payload accepted" });
  });

  // Test 7: Method Mismatch
  it('should return 404 when the method does not match for a valid path', () => {
    const response = handleNexusRequest('/services/v1/ping', 'GET');
    expect(response.status).toBe(404);
    expect(response.body).toBe("Not Found");
  });

  // Test 8: Invalid Path 
  it('should return 404 for an undefined path', () => {
    const response = handleNexusRequest('/unknown/api', 'POST');
    expect(response.status).toBe(404);
    expect(response.body).toBe("Not Found");
  });

  // Test 9: Case Sensitivity
  it('should be case sensitive and return 404 for lowercase methods', () => {
    const response = handleNexusRequest('/', 'get');
    expect(response.status).toBe(404);
  });

  // Test 10: Empty Input 
  it('should handle empty string inputs gracefully with a 404', () => {
    const response = handleNexusRequest('', '');
    expect(response.status).toBe(404);
    expect(response.body).toBe("Not Found");
  });
});