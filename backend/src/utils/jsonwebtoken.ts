import jwt from "jsonwebtoken";
const SECRET = "dummysecert";

interface User {
  id: number;
  name: string;
  email: string;
}
interface JwtPayload {
  id: number;
  name: string;
  email: string;
}
export function generateToken(user: User) {
  return jwt.sign({ id: user.id, name: user.name, email: user.email }, SECRET);
}
export function verifyToken(token: string): JwtPayload | null {
  try {
    const decode = jwt.verify(token, SECRET);
    console.log("decoded token data  from jwt is", decode);
    return decode as JwtPayload;
  } catch (err) {
    return null;
  }
}
