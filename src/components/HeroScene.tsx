import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, PerspectiveCamera, Environment, Points, PointMaterial, Float } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Suspense, useRef, useState } from "react";
import type { Group } from "three";
// @ts-ignore
import * as random from "maath/random/dist/maath-random.esm"; // Drei includes maath

const ParticleConstellation = (props: any) => {
    const ref = useRef<any>(null);
    // Generate 5000 random points in a sphere
    const [sphere] = useState(() => random.inSphere(new Float32Array(5000 * 3), { radius: 1.5 }));

    useFrame((_, delta) => {
        if (ref.current) {
             ref.current.rotation.x -= delta / 10;
             ref.current.rotation.y -= delta / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#60a5fa" // Blue-400
                    size={0.005}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

const SceneContent = () => {
    const groupRef = useRef<Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            // Parallax effect: subtle rotation based on mouse
            const targetX = state.mouse.y * 0.1;
            const targetY = state.mouse.x * 0.1;

            groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
            groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;
        }
    });

    return (
        <group ref={groupRef}>
             <Float speed={1} rotationIntensity={1} floatIntensity={1}>
                <ParticleConstellation scale={3} />
             </Float>
        </group>
    );
};

const HeroScene = () => {
    return (
        <div className="fixed top-0 left-0 w-full h-screen -z-10 bg-black">
            <Canvas dpr={[1, 2]} gl={{ antialias: false }}>
                <Suspense fallback={null}>
                    <PerspectiveCamera makeDefault position={[0, 0, 5]} />

                    {/* Subtle Lighting */}
                    <ambientLight intensity={0.5} />
                    
                    {/* Background Atmosphere */}
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                    <SceneContent />

                    {/* Dynamic Environment Reflections */}
                    <Environment preset="city" />

                    {/* Post Processing for the Glow */}
                    <EffectComposer>
                        <Bloom
                            luminanceThreshold={0.2}
                            mipmapBlur
                            intensity={0.5}
                            radius={0.4}
                        />
                    </EffectComposer>
                </Suspense>
            </Canvas>
        </div>
    );
};

export default HeroScene;
