import { data } from "react-router";

export function loader() {
  throw data({ error: "Not found" }, { status: 404 });
}

export function action() {
  throw data({ error: "Not found" }, { status: 404 });
}
