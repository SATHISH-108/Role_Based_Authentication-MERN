import jwt from "jsonwebtoken";

export const Protected = async (request, response, next) => {
  // console.log("request.headers_Protected", request.headers);
  //   request.headers_Protected {
  //   'accept-encoding': 'gzip, deflate, br',
  //   accept: '*/*',
  //   'user-agent': 'Thunder Client (https://www.thunderclient.com)',
  //   authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MTE3NjM4NDhkOGY3NTQ0M2E1OWExNiIsInJvbGUiOiJQYXRpZW50IiwiaWF0IjoxNzYzNjEzMjc5LCJleHAiOjE3NjM2MTY4Nzl9.UiG3-jxnI8_3cwanIZLjdkeGXnrpQu_xUeLRVtu6wlo',
  //   host: 'localhost:7001',
  //   connection: 'close'
  // }
  try {
    const authHeaders = request.headers.authorization; // Express lower-cases headers
    // console.log("authHeaders_Protected_auth.js", authHeaders);
    // authHeaders_Protected_auth.js
    // Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MTE3NjM4NDhkOGY3NTQ0M2E1OWExNiIsInJvbGUiOiJQYXRpZW50IiwiaWF0IjoxNzYzNjEzMjc5LCJleHAiOjE3NjM2MTY4Nzl9.UiG3-jxnI8_3cwanIZLjdkeGXnrpQu_xUeLRVtu6wlo

    if (!authHeaders || !authHeaders.startsWith("Bearer ")) {
      return response.status(401).json({ message: "JWT Token Missing" });
    }
    // const token = authHeaders.split(" ");
    //       token [
    //   'Bearer',
    //   'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MTE3NjM4NDhkOGY3NTQ0M2E1OWExNiIsInJvbGUiOiJQYXRpZW50IiwiaWF0IjoxNzYzNjEzMjc5LCJleHAiOjE3NjM2MTY4Nzl9.UiG3-jxnI8_3cwanIZLjdkeGXnrpQu_xUeLRVtu6wlo'
    // ]
    const token = authHeaders.split(" ")[1];
    // console.log("token_Protected_auth.js", token);
    // token_Protected_auth.js eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MTE3NjM4NDhkOGY3NTQ0M2E1OWExNiIsInJvbGUiOiJQYXRpZW50IiwiaWF0IjoxNzYzNjEzMjc5LCJleHAiOjE3NjM2MTY4Nzl9.UiG3-jxnI8_3cwanIZLjdkeGXnrpQu_xUeLRVtu6wlo
    if (!token) return res.status(401).json({ message: "JWT Token Missing" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    request.user = { id: decoded.id, role: decoded.role };
    console.log("decoded_Protected_auth.js", decoded);
    //       decoded_Protected_auth.js {
    //   id: '6911763848d8f75443a59a16',
    //   role: 'Patient',
    //   iat: 1763613279,
    //   exp: 1763616879
    // }
    return next();
  } catch (error) {
    console.log("Protected middleware error:", error);
    return response
      .status(401)
      .json({ success: false, message: "Authentication Failed" });
  }
};

export const AuthorizationRoles = (...allowedRoles) => {
  // console.log("allowedRoles", allowedRoles);
  //   allowedRoles [ 'Patient', 'Doctor', 'Admin' ]
  // allowedRoles [ 'Doctor', 'Admin' ]
  // allowedRoles [ 'Admin' ]
  const arrayOfRoles = allowedRoles.map(
    (r) => r[0].toUpperCase() + r.slice(1).toLowerCase()
  );
  console.log("arrayOfRoles", arrayOfRoles);
  //   arrayOfRoles [ 'Patient', 'Doctor', 'Admin' ]
  // arrayOfRoles [ 'Doctor', 'Admin' ]
  // arrayOfRoles [ 'Admin' ]
  return (request, response, next) => {
    if (!request.user || !request.user.role) {
      return response
        .status(401)
        .json({ message: "Unauthorized: No user information found" });
    }
    const userRole = request.user.role;
    if (!arrayOfRoles.includes(userRole)) {
      return response
        .status(403)
        .json({ message: "Forbidden: Insufficient Roles" });
    }
    return next();
  };
};
