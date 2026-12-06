import InfrastructureTopology, { type InfrastructureTopologyProps } from "@/components/custom/infrastructure-topology";

export default function InfrastructureTopologyDemo(props: InfrastructureTopologyProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <InfrastructureTopology {...props} />
      </div>
    </div>
  );
}
