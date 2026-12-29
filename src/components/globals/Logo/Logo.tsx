import { FC } from "react";
import { Link } from "react-router-dom";

import PATHS from "../../../router/paths";
import ILogoProps from "../../../types/ILogoProps";
import styles from "./Logo.module.scss"

const Logo: FC<ILogoProps> = ( {className} ) => {

    return (
        <Link
            to={ PATHS.MAIN_PAGE }
        >
          <span className={styles.logo}>Seeds</span>
        </Link>
    );
};

export default Logo;