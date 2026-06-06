/**
 * ShaderRenderer — thin wrapper around GrainGradient.
 *
 * This is the ONLY file in the codebase that imports @paper-design/shaders-react.
 * It is dynamically imported (never statically imported) so the shader library
 * module is NEVER loaded on mobile or devices without WebGL.
 *
 * Do not import this file directly. Use GradientBackground instead.
 */
import { GrainGradient } from '@paper-design/shaders-react'

export default function ShaderRenderer() {
  return (
    <GrainGradient
      style={{ height: '100%', width: '100%' }}
      colorBack="hsl(0, 0%, 4%)"
      softness={0.76}
      intensity={0.45}
      noise={0}
      shape="corners"
      offsetX={0}
      offsetY={0}
      scale={1}
      rotation={0}
      speed={1}
      colors={['hsl(79, 100%, 42%)', 'hsl(85, 90%, 30%)', 'hsl(100, 80%, 20%)']}
    />
  )
}
