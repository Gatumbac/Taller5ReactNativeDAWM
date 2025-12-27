# Gabriel Tumbaco Santana - Paralelo 1 - DAWM
# Taller React Native
## Ejercicio 1 - Tabs
---
### 1. Cómo ejecutar el proyecto.

Se deben instalar las dependencias y paquetes con el comando:
npm install 
en la raiz del proyecto

Luego ejecutar el comando
npx expo start 
para iniciar el servidor

### 2. Librerías instaladas
- React Navigation Native
- React Native Screens
- React Native Safe Area Contents
- React Navigation Bottom Tabs

Nota: Como tal no se usaron en el proyecto porque usamos Expo Router, que ya esta construido sobre React Native Navigation

### 3. Que aprendí

En primer lugar, aprendí la diferencia entre las formas de navegación en React (Stack y Tabs), cómo se estructura un proyecto en React Native y cómo hacer un menú de navegación o barra de navegación inferior funcional y usando las herramientas que me brinda el framework Expo de React Native. También repasé conceptos fundamentales sobre el estado en React con useState. Finalmente, cómo la navegación por Tabs maneja el concepto de "file based routing" o navegación por archivos.

### 4. Que es una pantalla
Una pantalla es un conjunto de elementos de la interfaz gráfica que permite separar las funcionalidades de la aplicación de forma que el usuario entienda el flujo que debe seguir para lograr sus objetivos dentro de la app.

### 5. Qué es un Tab
Un Tab es un botón que permite cambiar entre pantallas de forma intuitiva y respetando los estándares de navegación del framework React Native.

### 6. Qué es NavigationContainer
Es el elemento que controla la navegación y permite una navegación fluida entre las pantallas de la aplicación. No lo usamos en el proyecto de forma local porque Expo Router lo maneja implícitamente, pero para la versión de Snack si es necesario declararlo en el layout.

---
## Ejercicio 2 - Drawer

### 1. ¿Qué es Drawer Navigation?

Drawer Navigation es una forma de navegación en React Native y Expo Router que permite desplegar un menú de tipo hamburguesa para entrar en las diferentes secciones de la aplicación. Cada aplicación puede tener su propio layout e incluso anidar navegaciones.

### 2. ¿Qué es navegación anidada?

Navegación Anidada es la composición de formas de navegación en React Native y Expo. Nos permite tener varios niveles de navegación. El nivel más alto (Drawer) permite cambiar entre secciones, mientras que los niveles más bajos (Stack y Tabs) permiten cambiar entre pantallas de cada sección de la aplicación.

### 3. ¿Por qué se reutilizan pantallas en lugar de duplicarlas?

Se reutilizan pantallas en forma de componentes porque es una buena práctica de desarrollo de software, y sigue el principio DRY (do not repeat yourself). Permite que los cambios se hagan en un solo lugar, mejorando la mantenibilidad y escalabilidad del proyecto.

---
## Ejercicio 3 - Autenticacion con SQLite

Mismas preguntas que en el ejercicio #2

- 1. ¿Qué es Drawer Navigation?
- 2. ¿Qué es navegación anidada?
- 3. ¿Por qué se reutilizan pantallas en lugar de duplicarlas?