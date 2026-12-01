import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return <main className="not-found container"><span>404 ✳</span><h1>Looks like this page<br /><em>took a little detour.</em></h1><Link to="/" className="button button-dark"><ArrowLeft size={16} /> Back to ShopNest</Link></main>;
}
