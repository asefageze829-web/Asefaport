
import StaggerContainer, {
  StaggerItem,
} from "./StaggerContainer";

function StaggerTest() {
  return (
    <section className="section-padding bg-dark">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">

        <StaggerContainer className="contents" stagger={0.2}>
          {["HTML", "CSS", "JavaScript"].map((skill) => (
            <StaggerItem key={skill}>
              <div className="rounded-2xl border border-brand/20 bg-white/5 p-8 text-center text-xl font-bold text-brand">
                {skill}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}

export default StaggerTest;
