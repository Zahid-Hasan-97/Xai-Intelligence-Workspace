import { OrbitControls } from "@react-three/drei";
import { Lights } from "./Lights";
import { FloatingNodes } from "./FloatingNodes";

export const Scene = () => {
    return (
        <>
            <Lights />

            <FloatingNodes/>

            <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.8}
            />
        </>
    );
};