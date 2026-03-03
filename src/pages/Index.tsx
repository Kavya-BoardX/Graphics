import SceneChaos from "@/components/SceneChaos";
import SceneEngine from "@/components/SceneEngine";
import SceneStructuring from "@/components/SceneStructuring";
import SceneBoardroom from "@/components/SceneBoardroom";
import SceneFinal from "@/components/SceneFinal";

const Index = () => {
  return (
    <main className="bg-background overflow-x-hidden">
      <SceneChaos />
      <SceneEngine />
      <SceneStructuring />
      <SceneBoardroom />
      <SceneFinal />
    </main>
  );
};

export default Index;
