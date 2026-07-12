import Image from "next/image";
import Link from "next/link";


const NavBar = () => {
  return (
    <div>
      <div className="container mx-auto">
        <nav className="flex justify-between items-center py-4">
            <ul className="flex items-center gap-5">
                <li>
                    <Link href="/">Home</Link>
                </li>
                <li>
                     <Link href="/destinations">Destinations</Link>
                </li>
                <li>
                    <Link href="/my-bookings">My Bookings</Link>
                </li>
                <li>
                    <Link href="/admin">Admin</Link>
                </li>
            </ul>

            <div>
                <Image
                src={"/assets/Wanderlast.png"}
                width={150}
                height={150}
                alt="Wanderlast Logo"
                >

                </Image>
            </div>

            <ul className="flex items-center gap-5">
                <li>
                    <Link href="/">Profile</Link>
                </li>
                <li>
                     <Link href="/destinations">Login</Link>
                </li>
                <li>
                    <Link href="/admin">SignUp</Link>
                </li>
            </ul>
        </nav>
      </div>
    </div>
  );
};

export default NavBar;
