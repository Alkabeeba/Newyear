export default function ScenePlaceholder({ sceneNumber, title }) {
  return (
    <section
      className="scene-placeholder"
      aria-labelledby={`scene-title-${sceneNumber}`}
    >
      <span className="scene-placeholder__step">Scene {sceneNumber}</span>
      <h1 id={`scene-title-${sceneNumber}`} className="scene-placeholder__title">
        {title}
      </h1>
      <p className="scene-placeholder__status">
        Scaffold ready. This scene will be developed in an upcoming stage.
      </p>
    </section>
  );
}
