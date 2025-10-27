import Footer from "../components/Footer";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import styles from "./bigLayout.module.css";

function Home() {
    return (
        <div className={styles.container}>
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
}

export default Home;