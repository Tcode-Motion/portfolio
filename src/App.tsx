import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@/core/theme/ThemeContext';
import { MotionProvider } from '@/core/motion/MotionProvider';
import { BackgroundEngine } from '@/core/background/BackgroundEngine';
import { Navbar } from '@/modules/navigation/Navbar';
import { Footer } from '@/modules/navigation/Footer';
import { ScrollToTop } from '@/core/router/ScrollToTop';
import { HomePage } from '@/pages/HomePage';
const lazyPage=(load:()=>Promise<any>,name:string):React.FC<any>=>lazy(()=>load().then(m=>({default:m[name]}))) as React.FC<any>;
const AboutPage=lazyPage(()=>import('@/pages/AboutPage'),'AboutPage');
const NowPage=lazyPage(()=>import('@/pages/NowPage'),'NowPage');
const ProjectsPage=lazyPage(()=>import('@/pages/ProjectsPage'),'ProjectsPage');
const ProjectSlugPage=lazyPage(()=>import('@/pages/ProjectSlugPage'),'ProjectSlugPage');
const AppsPage=lazyPage(()=>import('@/pages/AppsPage'),'AppsPage');
const AppSlugPage=lazyPage(()=>import('@/pages/AppSlugPage'),'AppSlugPage');
const TechScriptPage=lazyPage(()=>import('@/pages/TechScriptPage'),'TechScriptPage');
const TechnologiesPage=lazyPage(()=>import('@/pages/TechnologiesPage'),'TechnologiesPage');
const WorkflowPage=lazyPage(()=>import('@/pages/WorkflowPage'),'WorkflowPage');
const JourneyPage=lazyPage(()=>import('@/pages/JourneyPage'),'JourneyPage');
const ConnectPage=lazyPage(()=>import('@/pages/ConnectPage'),'ConnectPage');
const ResumePage=lazyPage(()=>import('@/pages/ResumePage'),'ResumePage');
const BlogPage=lazyPage(()=>import('@/pages/BlogPage'),'BlogPage');
const NotFoundPage=lazyPage(()=>import('@/pages/NotFoundPage'),'NotFoundPage');
const DeveloperCliModal=lazyPage(()=>import('@/modules/cli/DeveloperCliModal'),'DeveloperCliModal');
const GlobalPlanetaryCanvas=lazyPage(()=>import('@/core/background/GlobalPlanetaryCanvas'),'GlobalPlanetaryCanvas');
const AppContent:React.FC=()=>{
 const [terminalOpen,setTerminalOpen]=useState(false);
 useEffect(()=>{const h=(e:KeyboardEvent)=>{if(e.key==='`'||e.key==='~'||(e.ctrlKey&&e.key.toLowerCase()==='k')){e.preventDefault();setTerminalOpen(p=>!p);}};window.addEventListener('keydown',h);return()=>window.removeEventListener('keydown',h);},[]);
 return <><ScrollToTop/><BackgroundEngine/><Suspense fallback={null}><GlobalPlanetaryCanvas/></Suspense><div className="min-h-dvh flex flex-col relative z-10"><Navbar onOpenCli={()=>setTerminalOpen(true)}/><main className="flex-1 w-full relative pb-24 md:pb-0"><Suspense fallback={<div className="min-h-[60dvh]"/>}><Routes>
 <Route path="/" element={<HomePage/>}/><Route path="/about" element={<AboutPage/>}/><Route path="/now" element={<NowPage/>}/><Route path="/projects" element={<ProjectsPage/>}/><Route path="/projects/:slug" element={<ProjectSlugPage/>}/><Route path="/apps" element={<AppsPage/>}/><Route path="/apps/:slug" element={<AppSlugPage/>}/><Route path="/techscript" element={<TechScriptPage/>}/><Route path="/technologies" element={<TechnologiesPage/>}/><Route path="/workflow" element={<WorkflowPage/>}/><Route path="/journey" element={<JourneyPage/>}/><Route path="/connect" element={<ConnectPage/>}/><Route path="/contact" element={<Navigate to="/connect" replace/>}/><Route path="/resume" element={<ResumePage/>}/><Route path="/blog" element={<BlogPage/>}/><Route path="*" element={<NotFoundPage/>}/>
 </Routes></Suspense></main><Footer/>{terminalOpen&&<Suspense fallback={null}><DeveloperCliModal isOpen={terminalOpen} onClose={()=>setTerminalOpen(false)}/></Suspense>}</div></>;
};
const App:React.FC=()=><BrowserRouter><ThemeProvider><MotionProvider><AppContent/></MotionProvider></ThemeProvider></BrowserRouter>;
export default App;
