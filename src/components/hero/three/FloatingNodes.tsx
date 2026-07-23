export const FloatingNodes = () => {
    return (
        <>
            <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.18, 32, 32]} />
                <meshStandardMaterial color="#8b5cf6" />
            </mesh>

            <mesh position={[1.4, 0.8, 0]}>
                <sphereGeometry args={[0.12, 32, 32]} />
                <meshStandardMaterial color="#06b6d4" />
            </mesh>

            <mesh position={[-1.3, -0.9, 0]}>
                <sphereGeometry args={[0.14, 32, 32]} />
                <meshStandardMaterial color="#ffffff" />
            </mesh>
        </>
    );
}