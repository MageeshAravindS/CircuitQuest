import {Utility} from "shared/site/containers/Header/Right/UtilitiesDropdown";

import {HeaderLeft}  from "./Left";
import {HeaderRight} from "./Right";



import "./index.scss";


type Props = {
    img: string;
    extraUtilities: Utility[];
}
export const Header = ({ img, extraUtilities }: Props) => (
    <header id="header">
        <HeaderLeft />

        <div className="header__center" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <a href="/" style={{ textDecoration: 'none' }}>
                <span style={{ fontSize: '24px', fontWeight: '800', color: '#e5e7eb', fontFamily: '"Orbitron", sans-serif', letterSpacing: '1px', whiteSpace: 'nowrap' }}>Circuit Quest</span>
            </a>
        </div>

        <HeaderRight extraUtilities={extraUtilities} />
    </header>
);
