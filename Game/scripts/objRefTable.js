const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.TiledBg,
		C3.Plugins.Sprite,
		C3.Behaviors.solid,
		C3.Behaviors.TileMovement,
		C3.Plugins.Keyboard,
		C3.Plugins.Model3D,
		C3.Plugins.Keyboard.Cnds.OnKey,
		C3.Plugins.Sprite.Acts.SetAnim,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.System.Acts.RestartLayout
	];
};
self.C3_JsPropNameTable = [
	{PlanoDeFundoEmBlocos: 0},
	{Sólido: 0},
	{Sprite: 0},
	{MovimentoEmGrid: 0},
	{Duck: 0},
	{Teclado: 0},
	{Sprite3: 0},
	{Gramado: 0},
	{Sprite5: 0},
	{Sprite6: 0},
	{Rock: 0},
	{Sprite2: 0},
	{Modelo3D: 0},
	{Sprite4: 0},
	{Sprite7: 0},
	{Sprite8: 0}
];

self.InstanceType = {
	PlanoDeFundoEmBlocos: class extends self.ITiledBackgroundInstance {},
	Sprite: class extends self.ISpriteInstance {},
	Duck: class extends self.ISpriteInstance {},
	Teclado: class extends self.IInstance {},
	Sprite3: class extends self.ISpriteInstance {},
	Gramado: class extends self.ISpriteInstance {},
	Sprite5: class extends self.ISpriteInstance {},
	Sprite6: class extends self.ISpriteInstance {},
	Rock: class extends self.ISpriteInstance {},
	Sprite2: class extends self.ISpriteInstance {},
	Modelo3D: class extends self.I3DModelInstance {},
	Sprite4: class extends self.ISpriteInstance {},
	Sprite7: class extends self.ISpriteInstance {},
	Sprite8: class extends self.ISpriteInstance {}
}