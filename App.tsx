import "react-native-get-random-values";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { TripProvider } from "./context/TripContext";

import TripList from "./app/TripList";
import CreateTrip from "./app/create";
import Planner from "./app/planner";
import Expenses from "./app/expenses";
import Gallery from "./app/gallery";
import Summary from "./app/summary";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <TripProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="TripList">
          <Stack.Screen name="TripList" component={TripList} options={{ title: "Trips" }} />
          <Stack.Screen name="CreateTrip" component={CreateTrip} options={{ title: "Create Trip" }} />
          <Stack.Screen name="Planner" component={Planner} options={{ title: "Planner" }} />
          <Stack.Screen name="Expenses" component={Expenses} options={{ title: "Expenses" }} />
          <Stack.Screen name="Gallery" component={Gallery} options={{ title: "Gallery" }} />
          <Stack.Screen name="Summary" component={Summary} options={{ title: "Summary" }} />
        </Stack.Navigator>
      </NavigationContainer>
    </TripProvider>
  );
}
