import Image from "next/image";
import Link from "next/link";
import { RxAvatar } from "react-icons/rx";


const NavBar = () => {
  return (
    <div>
      <div className="container mx-auto">
        <nav className="flex justify-between items-center py-4">
            <ul className="flex items-center gap-5">
                <li className="font-semibold">
                    <Link href="/">Home</Link>
                </li>
                <li className="font-semibold">
                     <Link href="/destinations">Destinations</Link>
                </li>
                <li className="font-semibold">
                    <Link href="/my-bookings">My Bookings</Link>
                </li>
                <li className="font-semibold">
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
                <li className="font-semibold">
                    <Link href="/" className="flex items-center gap-1"><RxAvatar className="text-xl" /> Profile</Link>
                </li>
                <li className="font-semibold">
                     <Link href="/destinations">Login</Link>
                </li>
                <li  className="font-semibold">
                    <Link href="/admin">SignUp</Link>
                </li>
            </ul>
        </nav>
      </div>
    </div>
  );
};

export default NavBar;
