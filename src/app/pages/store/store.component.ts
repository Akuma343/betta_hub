import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';

declare const google: any;

interface StoreItem {
  name: string;
  address?: string;
  rating?: number;
  website?: string;
  placeId?: string;
  lat?: number;
  lng?: number;
}

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './store.component.html',
  styleUrl: './store.component.css'
})
export class StoreComponent implements AfterViewInit {
  stores: StoreItem[] = [];
  selectedStore: StoreItem | null = null;

  private map!: any;
  private infoWindow!: any;
  private markers: any[] = [];

  async ngAfterViewInit(): Promise<void> {
    await this.loadGoogleMaps();
    this.initMap();
  }

  selectStore(store: StoreItem): void {
    this.selectedStore = store;

    if (store.lat && store.lng && this.map) {
      this.map.panTo({ lat: store.lat, lng: store.lng });
      this.map.setZoom(15);
    }
  }

  private loadGoogleMaps(): Promise<void> {
    return new Promise((resolve, reject) => {
      if ((window as any).google?.maps) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src =
        'https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places';
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Google Maps failed to load.'));
      document.head.appendChild(script);
    });
  }

  private initMap(): void {
    const center = { lat: 14.5995, lng: 120.9842 }; // Manila example

    this.map = new google.maps.Map(document.getElementById('store-map'), {
      center,
      zoom: 13,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true
    });

    this.infoWindow = new google.maps.InfoWindow();

    const service = new google.maps.places.PlacesService(this.map);

    const queries = [
      'betta fish store',
      'aquarium store',
      'fish shop',
      'pet shop'
    ];

    const bounds = new google.maps.LatLngBounds();

    queries.forEach((query) => {
      service.textSearch(
        {
          query: `${query} near Manila`
        },
        (results: any[], status: string) => {
          if (status !== google.maps.places.PlacesServiceStatus.OK || !results) {
            return;
          }

          results.forEach((place) => {
            if (!place.geometry?.location) return;

            const exists = this.stores.some(
              (s) => s.placeId === place.place_id || s.name === place.name
            );
            if (exists) return;

            const store: StoreItem = {
              name: place.name,
              address: place.formatted_address,
              rating: place.rating,
              placeId: place.place_id,
              lat: place.geometry.location.lat(),
              lng: place.geometry.location.lng()
            };

            this.stores.push(store);

            const marker = new google.maps.Marker({
              map: this.map,
              position: place.geometry.location,
              title: place.name
            });

            marker.addListener('click', () => {
              this.selectedStore = store;
              this.infoWindow.setContent(`
                <div style="max-width:220px;">
                  <strong>${place.name}</strong><br/>
                  ${place.formatted_address || 'No address available'}<br/>
                  Rating: ${place.rating ?? 'N/A'}
                </div>
              `);
              this.infoWindow.open(this.map, marker);

              if (place.place_id) {
                this.loadPlaceDetails(place.place_id, store);
              }
            });

            this.markers.push(marker);
            bounds.extend(place.geometry.location);
          });

          if (!bounds.isEmpty()) {
            this.map.fitBounds(bounds);
          }
        }
      );
    });
  }

  private loadPlaceDetails(placeId: string, store: StoreItem): void {
    const service = new google.maps.places.PlacesService(this.map);

    service.getDetails(
      {
        placeId,
        fields: ['name', 'formatted_address', 'rating', 'website']
      },
      (place: any, status: string) => {
        if (status !== google.maps.places.PlacesServiceStatus.OK || !place) {
          return;
        }

        store.website = place.website;
        store.address = place.formatted_address ?? store.address;
        store.rating = place.rating ?? store.rating;

        this.selectedStore = { ...store };
      }
    );
  }
}