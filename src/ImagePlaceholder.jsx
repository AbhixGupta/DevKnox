import React from 'react';
import { Image, Sparkles } from 'lucide-react';

/**
 * ImagePlaceholder Component
 * Displays styled placeholder for different image types
 * Based on: https://blog.tubikstudio.com/web-design-basic-types-of-images-web-content/
 */
const ImagePlaceholder = ({ type = 'illustration', alt = 'Image placeholder', className = '' }) => {
  const placeholders = {
    // 1. Logo / Brand Mark - 3D Metallic Shield
    logo: {
      title: '3D Logo Mark',
      description: 'Sleek futuristic shield merging with glowing microchip circuit',
      prompt: 'Metallic shield + circuit, neon cyan & emerald accents, Unreal Engine 5',
      gradient: 'from-[#00D9FF] via-[#10B981] to-[#A78BFA]',
      icon: Sparkles
    },

    // 2. Photography - Reality Check (NodeMCU Hardware)
    photography: {
      title: 'Hardware Photography',
      description: 'NodeMCU microcontroller on breadboard, moody lighting',
      prompt: 'Hands connecting jumper wires, glowing monitor background, macro lens, 8k',
      gradient: 'from-[#00D9FF] to-[#00B4D8]',
      icon: Image
    },

    // 3. Custom Illustrations - Cloud/DevOps
    illustration: {
      title: 'Cloud Architecture Illustration',
      description: 'Kubernetes grid with Docker containers, emerald green isometric',
      prompt: 'Floating K8s grid, glowing geometric cubes, clean minimalist tech',
      gradient: 'from-[#10B981] to-[#059669]',
      icon: Sparkles
    },

    // 4. 3D Graphics - Floating Keyboard/Motherboard
    '3d': {
      title: '3D Isometric Graphic',
      description: 'Glowing keyboard floating above metallic motherboard',
      prompt: 'Neon cyan pathways, glassmorphism elements, Blender render',
      gradient: 'from-[#00D9FF] via-[#A78BFA] to-[#10B981]',
      icon: Sparkles
    },

    // 5. Mascot / Icons - Helper Robot
    mascot: {
      title: 'Tech Helper Mascot',
      description: 'Cute futuristic robot with glowing cyan visor',
      prompt: 'Floating robot holding wrench and code, dark matte metal, 3D render',
      gradient: 'from-[#10B981] to-[#00D9FF]',
      icon: Sparkles
    }
  };

  const placeholder = placeholders[type] || placeholders.illustration;
  const Icon = placeholder.icon;

  return (
    <div className={`relative overflow-hidden rounded-xl ${className}`}>
      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${placeholder.gradient} opacity-20`}></div>

      {/* Mesh Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px]"></div>

      {/* Content */}
      <div className="relative glass-card p-8 min-h-[300px] flex flex-col items-center justify-center text-center">
        <div className="mb-4">
          <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${placeholder.gradient} flex items-center justify-center animate-float`}>
            <Icon className="w-8 h-8 text-[#0B0F19]" />
          </div>
        </div>

        <h3 className="text-xl font-black text-white mb-2">{placeholder.title}</h3>
        <p className="text-sm text-[#8B92A8] mb-4 max-w-xs">{placeholder.description}</p>

        <div className="mt-4 px-4 py-2 glass-card rounded-lg border-primary">
          <p className="text-xs text-[#8B92A8] font-mono">
            Prompt: {placeholder.prompt}
          </p>
        </div>

        {/* Image Coming Soon Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 glass-card rounded-full text-xs font-bold text-primary border-primary">
          Image Coming Soon
        </div>
      </div>
    </div>
  );
};

export default ImagePlaceholder;
