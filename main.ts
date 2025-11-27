namespace aiTilemap {
    export class TileMap {
        aiSprite: Sprite;
        tileMap: tiles.TileMap;

        constructor(s: Sprite) {
            this.aiSprite = s;
            this.tileMap = new tiles.TileMap();
        }

        onDetectedObstacleOfBuffer(data: Buffer, handler: () => void) {
           if (this.getDataAsBuffer(data)) handler();
           else return;
        }

        getDataAsBuffer(data: Buffer): boolean {
            return (((this.tileMap.data) as any).data)  === data;
        }
    }
}