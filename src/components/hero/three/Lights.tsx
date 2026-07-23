export const Lights = () => {
    return (
        <>
            <ambientLight intensity={1} />

            <directionalLight
                position={[5, 5, 5]}
                intensity={2}
            />

            <pointLight
                position={[-5, -5, 5]}
                intensity={3}
            />
        </>
    );
};