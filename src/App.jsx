import { RouterProvider } from "react-router-dom";
import { TooltipProvider } from "@/components/ui";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { router } from "@/routes/router";

export default function App() {
  return (
    <ThemeProvider>
      <CurrencyProvider>
        <TooltipProvider>
          <RouterProvider router={router} />
        </TooltipProvider>
      </CurrencyProvider>
    </ThemeProvider>
  );
}
