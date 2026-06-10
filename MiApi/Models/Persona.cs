namespace MiApi.Models
{
    // Esta clase representa una persona en la base de datos
    public class Persona
    {
        // Identificador único de cada persona, lo genera la base de datos sola
        public int Id { get; set; }

        // Nombre de la persona
        public string Nombre { get; set; } = string.Empty;

        // Edad de la persona
        public int Edad { get; set; }

        // Se agregó este campo nuevo para guardar la dirección de la persona
        // Debe tener mínimo 10 caracteres, eso se valida en el controlador
        public string Direccion { get; set; } = string.Empty;
    }
}