const PaginaFooter = () => {
  return (
    <footer className="border-border/50 bg-background/50 rounded-b-2xl py-9 backdrop-blur-sm px-6 mt-auto border-t">
      <div className="flex flex-col items-center justify-center space-y-2">
        <p className="text-muted-foreground text-sm">
          © 2025 Focuz. Todos os direitos reservados.
        </p>
        <div className="text-muted-foreground flex items-center space-x-4 text-xs">
          <span>Termos de Uso</span>
          <span>•</span>
          <span>Política de Privacidade</span>
          <span>•</span>
          <span>Suporte</span>
        </div>
      </div>
    </footer>
  );
};

export default PaginaFooter;
