const OLD = 'https://ymne22.github.io/Portfolio-Ymne-Web/';

const ENTRIES = [
  {
    id: 1, title: 'Ymne LightingStack (URP)', tags: ['Unity', 'URP', 'SSGI', 'SSAO'], status: 'WIP',
    desc: 'SSGI and SSAO bundled into a single drop-in renderer feature.',
    video: 'Assets/Video/Shader/YmneLightingStackURP.webm'
  },
  {
    id: 2, title: 'Ymne Procedural Clouds (URP)', tags: ['Unity', 'URP', 'Volumetrics'], status: 'WIP',
    desc: 'Raymarched volumetric clouds with density shaping and temporal accumulation.',
    video: 'Assets/Video/Shader/YmneProceduralCloudsURP.webm'
  },
  {
    id: 3, title: 'Ymne-PBR (URP)', tags: ['Unity', 'URP', 'PBR'], status: 'WIP',
    desc: 'Ground-up physically based shading, GGX specular, energy conservation, full IBL.',
    video: 'Assets/Video/Shader/YmnePBRURP.webm'
  },
  {
    id: 4, title: 'Ymne LightingFX (BRP)', tags: ['Unity', 'BRP', 'SSGI', 'SSR', 'Voxel'], status: 'Released',
    desc: 'SSGI, SSAO, SSR, volumetric atmosphere and voxel volumetric lighting, one stack.',
    video: 'Assets/Video/Shader/YmneLightingFXUnity.webm',
    blog: 'Blog/Shaders/YmneLightingFX/index.html'
  },
  {
    id: 5, title: 'Procedural Texture Generator', tags: ['Unity', 'BRP', 'Procedural'], status: 'Released',
    desc: 'Brick, stone, dirt, sand and wood generated in-shader with parallax depth.',
    video: 'Assets/Video/Shader/ProceduralTextureGenerator.webm',
    blog: 'Blog/Shaders/ProceduralTextureGen/index.html'
  },
  {
    id: 6, title: 'Volumetric Cloud Shadow (BRP)', tags: ['Unity', 'BRP', 'Shadows'], status: 'Released',
    desc: 'Depth-reconstructed cloud shadows projected from object space, cheap on dynamic scenes.',
    video: 'Assets/Video/Shader/VolumetricCloudShadow.webm',
    blog: 'Blog/Shaders/VolumetricCloudShader/index.html'
  },
  {
    id: 7, title: 'Impostor Mesh Generator', tags: ['Unity', 'URP', 'Editor', 'Optimisation'], status: 'Editor Tool',
    desc: 'Bake meshes into octahedral impostors with bilinear frame blending, LOD savings without the LOD chain.',
    video: 'Assets/Video/Shader/ImpostorMeshGenerator.webm',
    blog: 'Blog/Shaders/ImpostorGenerator/index.html'
  },
  {
    id: 8, title: 'Grass Shell Generator (BRP)', tags: ['Unity', 'BRP', 'Shell Texturing'], status: 'Released',
    desc: 'Shell-textured grass blades with parallax refinement, dense fields, few polygons.',
    video: 'Assets/Video/Shader/ProceduralGrassShell.webm',
    blog: 'Blog/Shaders/ProceduralGrassShellGen/index.html'
  },
  {
    id: 9, title: 'Cel Shading', tags: ['Unity', 'Godot', 'Toon', 'SSS'], status: 'Released',
    desc: 'Anime-ready toon lighting, hard shadow bands, SSS approximation, rim light, double-sided.',
    video: 'Assets/Video/Shader/ToonUnity.webm',
    blog: 'Blog/Shaders/CelShading/index.html'
  },
  {
    id: 10, title: 'Procedural Skybox', tags: ['Godot 4', 'Sky', 'Volumetrics'], status: 'Released',
    desc: 'Dynamic atmospheric scattering with day/night cycle and raymarched cloud layers.',
    video: 'Assets/Video/Shader/ProceduralCloudSkyGodot.webm',
    blog: 'Blog/Shaders/ProceduralSkybox/index.html'
  },
  {
    id: 11, title: 'Software Raytracing (BRP)', tags: ['Unity', 'BRP', 'Compute', 'BVH'], status: 'Released',
    desc: 'Compute-shader ray tracer with BVH acceleration, recursive reflections and temporal denoising.',
    video: 'Assets/Video/Shader/SRTUnity.webm',
    blog: 'Blog/Shaders/SoftwareRaytracing/index.html'
  },
  {
    id: 12, title: 'Fake Light (BRP)', tags: ['Unity', 'BRP', 'Screen Space'], status: 'Released',
    desc: 'Screen-space raymarched shadow volumes and volumetric halos, localised lighting with zero realtime lights.',
    video: 'Assets/Video/Shader/FakeLight.webm',
    blog: 'Blog/Shaders/FakeLight/index.html'
  },
  {
    id: 13, title: 'Stylized Water Shader (BRP)', tags: ['Unity', 'BRP', 'SSR', 'Toon'], status: 'Released',
    desc: 'SSR, procedural waves, toon shading and anime-style sparkles for cinematic oceans.',
    video: 'Assets/Video/Shader/StylizedWater.webm',
    blog: 'Blog/Shaders/StylizedWaterShader/index.html'
  },
  {
    id: 14, title: 'Texture Bulk Editor', tags: ['Unity', 'Editor', 'Pipeline'], status: 'Editor Tool',
    desc: 'Batch-edit import settings across thousands of textures, platform overrides, selective toggles.',
    image: 'Assets/Images/Shader/TextureBulkEditor.webp',
    blog: 'Blog/Shaders/TextureBulkEditor/index.html'
  },
  {
    id: 15, title: 'Mesh LOD Generator', tags: ['Unity', 'Editor', 'Optimisation'], status: 'Editor Tool',
    desc: 'Automatic LOD chain generation with intelligent decimation and quality-preserving simplification.',
    video: 'Assets/Video/Shader/MeshLODGenerator.webm',
    blog: 'Blog/Shaders/MeshLODGenerator/index.html'
  },
  {
    id: 16, title: 'SSGI (BRP), Deprecated', tags: ['Unity', 'BRP', 'SSGI'], status: 'Legacy',
    desc: 'Early screen-space global illumination. Superseded by the LightingStack, kept for reference.',
    video: 'Assets/Video/Shader/OLD_YmneSSGIUnity.webm',
    href: 'https://github.com/Ymne22/Screen-Space-Global-Illumination-SSGI-for-Unity-Built-in-RP'
  },
  {
    id: 17, title: 'Procedural Water (BRP)', tags: ['Unity', 'BRP', 'Gerstner'], status: 'Released',
    desc: 'Gerstner wave simulation with depth-based absorption and screen-space refraction.',
    video: 'Assets/Video/Shader/WaterUnity.webm',
    blog: 'Blog/Shaders/ProceduralWater/index.html'
  },
  {
    id: 18, title: 'Custom PBR (BRP), Deprecated', tags: ['Unity', 'BRP', 'PBR'], status: 'Legacy',
    desc: 'Hand-written GGX physically based shader. Superseded by the URP rewrite.',
    video: 'Assets/Video/Shader/OLD_YmnePBRUnity.webm',
    href: 'https://github.com/Ymne22/Custom-GGX-PBR-Shader-for-Unity-BRP'
  },
  {
    id: 19, title: 'PSX Shader Pack', tags: ['Unity', 'Godot', 'Retro', 'Dither'], status: 'Released',
    desc: 'Vertex snapping, affine texture warping, colour quantization and dithered transparency.',
    video: 'Assets/Video/Shader/PSXUnity.webm',
    blog: 'Blog/Shaders/PSX/index.html'
  }
];
