import Link from "next/link";
import  logoImg from "../assets/logo.png";
import Image from "next/image";
import classes from "./main-header.module.css";
export default function MainHeader() {
return (
    <header className={classes.header}>
      <Link className={classes.logo} href="/">
      <Image src={logoImg} alt="Logo"  />Nextlevel Food
       </Link>
      <nav className={classes.nav}>
        <ul>
            <li>
                <Link href="/meal">Meals</Link>



            </li>
            <li>
              <Link href="/community">Community meal</Link>
            </li>
        </ul>
      </nav>



     
    </header>
  );

}