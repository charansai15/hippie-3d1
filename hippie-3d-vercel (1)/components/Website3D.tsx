'use client';

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Stars, Environment, ContactShadows } from "@react-three/drei";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Code2,
  Cloud,
  ShieldCheck,
  Rocket,
  Cpu,
  Server,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const features = [
  {
    icon: <Code2 className="h-5 w-5" />,
    title: "Custom Software",
    body: "Design and development of secure, scalable web & mobile apps tailored to your business.",
  },
  {
    icon: <Cloud className="h-5 w-5" />,
    title: "Cloud & DevOps",
    body: "CI/CD pipelines, containerization, and cloud architecture on AWS, Azure, and GCP.",
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Security by Design",
    body: "Threat modeling, zero-trust patterns, audits, and compliance baked into delivery.",
  },
  {
    icon: <Server className="h-5 w-5" />,
    title: "Data & APIs",
    body: "Observability-first microservices, real-time data pipelines, and resilient APIs.",
  },
];

const stack = [
  "Java",
  "Spring Boot",
  "Node.js",
  "React",
  "Next.js",
  "PostgreSQL",
  "Kafka",
  "Docker",
  "Kubernetes",
  "AWS",
  "Azure",
  "GCP",
];

function SectionTitle({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      <div className="text-xs uppercase tracking-widest text-zinc-500">{eyebrow}</div>
      <h2 className="text-2xl md:text-3xl font-bold mt-1">{title}</h2>
      {desc && <p className="text-zinc-600 mt-2">{desc}</p>}
    </div>
  );
}

// -------------------- 3D SCENE --------------------
function HLogo3D({ color = "#10b981" }: { color?: string }) {
  const group = useRef<any>();
  const [hover, setHover] = useState(false);
  useFrame((_, dt) => {
    if (!group.current) return;
    group.current.rotation.y += dt * (hover ? 1.2 : 0.4);
    group.current.rotation.x = Math.sin(Date.now() * 0.0005) * 0.15;
  });
  return (
    <group ref={group} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
      <mesh castShadow position={[-0.9, 0, 0]}>
        <boxGeometry args={[0.4, 2, 0.4]} />
        <meshStandardMaterial color={color} metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh castShadow position={[0.9, 0, 0]}>
        <boxGeometry args={[0.4, 2, 0.4]} />
        <meshStandardMaterial color={color} metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh castShadow position={[0, 0, 0]}>
        <boxGeometry args={[1.6, 0.4, 0.4]} />
        <meshStandardMaterial color={color} metalness={0.4} roughness={0.35} />
      </mesh>
    </group>
  );
}

function HeroScene() {
  return (
    <Canvas className="h-full w-full" dpr={[1, 2]} shadows camera={{ position: [0, 1.2, 4.5], fov: 45 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
      <directionalLight position={[-5, 3, -3]} intensity={0.4} />
      <Stars radius={60} depth={50} count={4000} factor={4} fade speed={0.6} />
      <Environment preset="city" />
      <Float floatIntensity={1.2} rotationIntensity={0.6}>
        <HLogo3D />
      </Float>
      <ContactShadows position={[0, -1.25, 0]} opacity={0.35} scale={10} blur={1.5} far={10} />
      <OrbitControls enablePan={false} minDistance={3} maxDistance={8} enableDamping dampingFactor={0.08} />
    </Canvas>
  );
}

// -------------------- PAGE --------------------
export default function Website3D() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-zinc-50 text-zinc-900">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600" />
            <span className="font-bold text-lg tracking-tight">hippie</span>
            <Badge className="ml-2 bg-emerald-600 text-white">IT</Badge>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:text-emerald-700">Services</a>
            <a href="#process" className="hover:text-emerald-700">Process</a>
            <a href="#work" className="hover:text-emerald-700">Work</a>
            <a href="#stack" className="hover:text-emerald-700">Stack</a>
            <a href="#contact" className="hover:text-emerald-700">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button className="hidden md:inline-flex">Get a quote</Button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-stretch py-10 md:py-16">
          <div className="flex flex-col justify-center">
            <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="text-3xl md:text-5xl font-extrabold leading-tight">
              Future‑ready software,
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600"> beautifully engineered.</span>
            </motion.h1>
            <p className="mt-4 text-zinc-600 max-w-xl">
              Hippie blends craftsmanship with cutting‑edge tech. Explore our interactive 3D hero—then let’s build something extraordinary together.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button>
                Start a project <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline">See our work</Button>
            </div>
            <div className="mt-6 flex items-center gap-4 text-xs text-zinc-500">
              <div className="flex items-center gap-1"><ShieldCheck className="h-4 w-4" /> ISO-ready practices</div>
              <div className="flex items-center gap-1"><Rocket className="h-4 w-4" /> 2–6 week MVPs</div>
              <div className="flex items-center gap-1"><Cpu className="h-4 w-4" /> Senior engineers only</div>
            </div>
          </div>

          <div className="h-[420px] md:h-[520px] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-zinc-200 bg-zinc-900">
            <HeroScene />
          </div>
        </div>
      </section>

      <section id="services" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            eyebrow="What we do"
            title="Pragmatic services. Enterprise outcomes."
            desc="From discovery to delivery—streamlined for speed, safety, and measurable value."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <Card key={i} className="rounded-2xl shadow-sm">
                <CardHeader>
                  <div className="flex items-center gap-2 text-emerald-700">
                    {f.icon}
                    <CardTitle className="text-base">{f.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 text-sm text-zinc-600">{f.body}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle eyebrow="How we work" title="A clear path from idea to impact" />
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { n: "01", t: "Discover", d: "Workshops, user journeys, and risk mapping to align on value." },
              { n: "02", t: "Design", d: "System & UX design; security and data considerations up front." },
              { n: "03", t: "Deliver", d: "Agile sprints with demos. CI/CD pipelines from day one." },
              { n: "04", t: "Scale", d: "Observability, autoscaling, and cost controls for growth." },
            ].map((s) => (
              <Card key={s.n} className="rounded-2xl">
                <CardHeader>
                  <div className="text-xs text-zinc-500">{s.n}</div>
                  <CardTitle className="text-lg">{s.t}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-zinc-600">{s.d}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle eyebrow="Selected work" title="Outcomes we deliver" desc="A glimpse at the kind of results Hippie ships for clients." />
          <div className="grid md:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="rounded-2xl overflow-hidden">
                <div className="h-40 bg-gradient-to-br from-emerald-500/20 to-teal-500/20" />
                <CardHeader>
                  <CardTitle className="text-base">Project {i}: Modernization</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-zinc-600">
                  Migrated legacy monolith to cloud-native microservices, improved deployment lead time by 80%.
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="stack" className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle eyebrow="Tech we love" title="Proven technologies. Modern patterns." />
          <div className="flex flex-wrap gap-2 justify-center">
            {stack.map((s) => (
              <Badge key={s} className="rounded-full py-1 px-3 border border-zinc-200 bg-zinc-100">{s}</Badge>
            ))}
          </div>
          <div className="text-center mt-6 text-sm text-zinc-600">
            We pick tools to fit your problem—never the other way around.
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-6xl mx-auto px-4">
          <Card className="rounded-2xl border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50">
            <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-emerald-700">Let’s build</div>
                <h3 className="text-xl md:text-2xl font-semibold mt-1">Launch your next product with hippie</h3>
                <p className="text-sm text-zinc-600 mt-1">
                  Fixed-scope MVPs or dedicated teams, ready in days—not months.
                </p>
              </div>
              <Button>Book a discovery call</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="contact" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle eyebrow="Contact" title="Tell us about your project" desc="We usually reply within one business day." />
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="md:col-span-2 rounded-2xl">
              <CardContent className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input placeholder="Your name" />
                  <Input placeholder="Email" type="email" />
                </div>
                <Input placeholder="Company" />
                <Textarea placeholder="What would you like to build?" className="min-h-[120px]" />
                <Button>Send message</Button>
                <div className="text-xs text-zinc-500">By submitting, you agree to our friendly privacy policy.</div>
              </CardContent>
            </Card>
            <div className="space-y-4">
              <Card className="rounded-2xl">
                <CardContent className="p-5 flex items-start gap-3 text-sm text-zinc-700">
                  <Mail className="h-4 w-4 mt-1" /> hello@hippie.dev
                </CardContent>
              </Card>
              <Card className="rounded-2xl">
                <CardContent className="p-5 flex items-start gap-3 text-sm text-zinc-700">
                  <Phone className="h-4 w-4 mt-1" /> +1 (555) 012‑3456
                </CardContent>
              </Card>
              <Card className="rounded-2xl">
                <CardContent className="p-5 flex items-start gap-3 text-sm text-zinc-700">
                  <MapPin className="h-4 w-4 mt-1" /> Toronto, Canada
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-600">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-gradient-to-br from-emerald-500 to-teal-600" />
            <span className="font-semibold">hippie</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="#services" className="hover:text-emerald-700">Services</a>
            <a href="#process" className="hover:text-emerald-700">Process</a>
            <a href="#work" className="hover:text-emerald-700">Work</a>
            <a href="#stack" className="hover:text-emerald-700">Stack</a>
            <a href="#contact" className="hover:text-emerald-700">Contact</a>
          </div>
          <div>© {new Date().getFullYear()} hippie. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
