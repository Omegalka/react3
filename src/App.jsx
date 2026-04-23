import StatefulComponent from "./components/StatefulComponent";
import StatelessComponent from "./components/StatelessComponent";
import ControlledForm from "./components/ControlledForm";
import UncontrolledForm from "./components/UncontrolledForm";
import DataFetcher from "./components/DataFetcher";

function App() {
  return (
    <div className="app">
      <h1>React Components Project</h1>

      <StatefulComponent />
      <StatelessComponent message="Hello! I am a stateless component." />
      <ControlledForm />
      <UncontrolledForm />
      <DataFetcher />
    </div>
  );
}

export default App;