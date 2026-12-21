import React from "react";
import { Link } from "react-router";

export function RouterLink({ href, ...props }) {
    return <Link to={href} {...props} />;
}
