import { MoveRight, PhoneCall } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";

function CTA() {
    return (
        <div className="w-full py-16 md:py-20 lg:py-24 bg-black text-white border-t border-white/5">
            <div className="container mx-auto px-6 max-w-[1000px]">
                <div className="flex flex-col text-center bg-[#050505] border border-white/10 rounded-3xl p-8 md:p-12 lg:p-16 gap-6 items-center shadow-2xl relative overflow-hidden">

                    {/* Subtle Background Glow effect */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />

                    <div className="relative z-10">
                        <Badge variant="outline" className="px-4 py-1.5 text-sm uppercase tracking-wider mb-2 bg-[#111] border-white/10">
                            Transform Your Workflow
                        </Badge>
                    </div>

                    <div className="flex flex-col gap-4 relative z-10">
                        <h3 className="text-3xl md:text-5xl lg:text-6xl tracking-[-0.02em] font-medium max-w-3xl mx-auto leading-tight text-white">
                            Ready to automate your digital success?
                        </h3>
                        <p className="text-lg md:text-xl leading-relaxed tracking-tight text-gray-400 max-w-2xl mx-auto mt-2">
                            Stop relying on manual processes and outdated methods. Leverage our AI to design, build, and scale your brand faster and more intelligently than ever before.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 mt-6 relative z-10 w-full sm:w-auto">
                        <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto h-14 bg-transparent border-white/20 hover:bg-white/5 text-base shadow-sm">
                            Talk to an Expert <PhoneCall className="w-4 h-4 ml-1 opacity-70" />
                        </Button>
                        <Button size="lg" className="gap-2 w-full sm:w-auto h-14 bg-white text-black hover:bg-gray-200 text-base shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                            Start Free Trial <MoveRight className="w-5 h-5 ml-1" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export { CTA };
